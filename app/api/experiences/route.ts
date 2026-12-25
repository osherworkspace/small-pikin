import { auth } from "@/lib/auth/server";
import { db } from "@/lib/db";

async function currentUser() {
  const { data } = await auth.getSession();
  const user = data?.user;
  if (!user) return null;
  const result = await db.query(
    `INSERT INTO app_users (auth_user_id, email, display_name)
     VALUES ($1, $2, $3)
     ON CONFLICT (auth_user_id) DO UPDATE SET
       email = EXCLUDED.email,
       display_name = COALESCE(EXCLUDED.display_name, app_users.display_name),
       updated_at = now()
     RETURNING id`,
    [user.id, user.email ?? null, user.name ?? null],
  );
  return { authUser: user, id: result.rows[0].id as string };
}

export async function GET() {
  if (!process.env.DATABASE_URL) return Response.json({ error: "Cloud database is not configured." }, { status: 503 });
  try {
    const user = await currentUser();
    if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const result = await db.query(
      `SELECT e.id, e.occasion, e.recipient, e.partner_name AS "partnerName",
              e.relationship_date AS "relationshipDate", e.title, e.description,
              e.visibility, e.share_slug AS "shareSlug", e.created_at AS "createdAt",
              e.updated_at AS "updatedAt",
              COALESCE(json_agg(json_build_object(
                'id', m.id, 'caption', m.caption, 'memoryDate', m.memory_date,
                'mediaKey', m.media_object_key, 'mediaType', m.media_type,
                'sortOrder', m.sort_order
              ) ORDER BY m.sort_order, m.created_at) FILTER (WHERE m.id IS NOT NULL), '[]') AS memories
       FROM experiences e
       LEFT JOIN memories m ON m.experience_id = e.id
       WHERE e.owner_user_id = $1 OR EXISTS (
         SELECT 1 FROM experience_collaborators c
         WHERE c.experience_id = e.id AND c.user_id = $1 AND c.accepted_at IS NOT NULL
       )
       GROUP BY e.id
       ORDER BY e.updated_at DESC`,
      [user.id],
    );
    return Response.json({ experiences: result.rows });
  } catch (error) {
    console.error("List experiences failed", error);
    return Response.json({ error: "Unable to load your experiences." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!process.env.DATABASE_URL) return Response.json({ error: "Cloud database is not configured." }, { status: 503 });
  try {
    const user = await currentUser();
    if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const body = await request.json();
    const occasion = String(body.occasion ?? "");
    const recipient = String(body.recipient ?? "").trim();
    const title = String(body.title ?? "").trim();
    if (!["birthday", "love", "graduation", "family"].includes(occasion) || !recipient || !title) {
      return Response.json({ error: "Choose a valid occasion and provide a recipient and title." }, { status: 400 });
    }
    const result = await db.query(
      `INSERT INTO experiences (owner_user_id, occasion, recipient, partner_name, relationship_date, title)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, occasion, recipient, partner_name AS "partnerName",
                 relationship_date AS "relationshipDate", title, visibility,
                 created_at AS "createdAt", updated_at AS "updatedAt"`,
      [user.id, occasion, recipient, occasion === "love" ? String(body.partnerName ?? "").trim() || null : null,
       occasion === "love" && body.relationshipDate ? body.relationshipDate : null, title],
    );
    return Response.json({ experience: result.rows[0] }, { status: 201 });
  } catch (error) {
    console.error("Create experience failed", error);
    return Response.json({ error: "Unable to create this experience." }, { status: 500 });
  }
}
