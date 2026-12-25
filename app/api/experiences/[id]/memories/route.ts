import { auth } from "@/lib/auth/server";
import { db } from "@/lib/db";

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  if (!process.env.DATABASE_URL) return Response.json({ error: "Cloud database is not configured." }, { status: 503 });
  try {
    const { data } = await auth.getSession();
    if (!data?.user) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const { id } = await context.params;
    const owner = await db.query(
      `SELECT e.id FROM experiences e
       JOIN app_users u ON u.id = e.owner_user_id
       WHERE e.id = $1 AND u.auth_user_id = $2
       UNION
       SELECT e.id FROM experiences e
       JOIN experience_collaborators c ON c.experience_id = e.id
       JOIN app_users u ON u.id = c.user_id
       WHERE e.id = $1 AND u.auth_user_id = $2 AND c.role = 'editor' AND c.accepted_at IS NOT NULL
       LIMIT 1`,
      [id, data.user.id],
    );
    if (!owner.rowCount) return Response.json({ error: "Experience not found or access denied." }, { status: 404 });
    const body = await request.json();
    const caption = String(body.caption ?? "").trim();
    const mediaKey = body.mediaKey ? String(body.mediaKey) : null;
    const mediaType = body.mediaType ? String(body.mediaType) : null;
    if (mediaType && !["image", "video", "audio"].includes(mediaType)) return Response.json({ error: "Unsupported media type." }, { status: 400 });
    if (mediaKey && !mediaKey.startsWith("users/" + data.user.id + "/")) return Response.json({ error: "You can only attach media uploaded to your own account." }, { status: 403 });
    const result = await db.query(
      `INSERT INTO memories (id, experience_id, caption, media_object_key, media_type, memory_date, sort_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (id) DO UPDATE SET caption = EXCLUDED.caption,
         media_object_key = EXCLUDED.media_object_key, media_type = EXCLUDED.media_type,
         memory_date = EXCLUDED.memory_date, sort_order = EXCLUDED.sort_order, updated_at = now()
       WHERE memories.experience_id = EXCLUDED.experience_id
       RETURNING id, caption, media_object_key AS "mediaKey", media_type AS "mediaType",
                 memory_date AS "memoryDate", sort_order AS "sortOrder"`,
      [body.memoryId || crypto.randomUUID(), id, caption, mediaKey, mediaType, body.memoryDate || null, Number.isInteger(body.sortOrder) ? body.sortOrder : 0],
    );
    await db.query("UPDATE experiences SET updated_at = now() WHERE id = $1", [id]);
    return Response.json({ memory: result.rows[0] }, { status: 201 });
  } catch (error) {
    console.error("Add memory failed", error);
    return Response.json({ error: "Unable to save this memory." }, { status: 500 });
  }
}
