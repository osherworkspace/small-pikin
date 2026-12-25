import { auth } from "@/lib/auth/server";
import { db } from "@/lib/db";

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  if (!process.env.DATABASE_URL) return Response.json({ error: "Cloud database is not configured." }, { status: 503 });
  try {
    const { data } = await auth.getSession();
    if (!data?.user) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const { id } = await context.params;
    const body = await request.json();
    const result = await db.query(
      `UPDATE experiences e SET title = $1, updated_at = now()
       FROM app_users u WHERE e.id = $2 AND e.owner_user_id = u.id AND u.auth_user_id = $3
       RETURNING e.id, e.title, e.updated_at AS "updatedAt"`,
      [String(body.title ?? "").trim(), id, data.user.id],
    );
    if (!result.rowCount) return Response.json({ error: "Experience not found." }, { status: 404 });
    return Response.json({ experience: result.rows[0] });
  } catch (error) {
    console.error("Update experience failed", error);
    return Response.json({ error: "Unable to update this experience." }, { status: 500 });
  }
}
