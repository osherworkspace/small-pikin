import { S3Client, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { auth } from "@/lib/auth/server";
import { db } from "@/lib/db";

export async function GET(request: Request) {
  const { data } = await auth.getSession();
  if (!data?.user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const key = new URL(request.url).searchParams.get("key");
  if (!key || key.length > 1024) return Response.json({ error: "A valid media key is required." }, { status: 400 });
  if (!process.env.DATABASE_URL) return Response.json({ error: "Cloud database is not configured." }, { status: 503 });
  const access = await db.query(
    `SELECT m.id FROM memories m
     JOIN experiences e ON e.id = m.experience_id
     JOIN app_users u ON u.id = e.owner_user_id
     WHERE m.media_object_key = $1 AND u.auth_user_id = $2
     UNION
     SELECT m.id FROM memories m
     JOIN experiences e ON e.id = m.experience_id
     JOIN experience_collaborators c ON c.experience_id = e.id
     JOIN app_users u ON u.id = c.user_id
     WHERE m.media_object_key = $1 AND u.auth_user_id = $2 AND c.accepted_at IS NOT NULL
     LIMIT 1`,
    [key, data.user.id],
  );
  if (!access.rowCount) return Response.json({ error: "Media not found or access denied." }, { status: 404 });
  const { AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_ENDPOINT_URL_S3, AWS_REGION } = process.env;
  if (!AWS_ACCESS_KEY_ID || !AWS_SECRET_ACCESS_KEY || !AWS_ENDPOINT_URL_S3 || !AWS_REGION) {
    return Response.json({ error: "Private media storage is not configured." }, { status: 503 });
  }
  const client = new S3Client({ region: AWS_REGION, endpoint: AWS_ENDPOINT_URL_S3, forcePathStyle: true,
    credentials: { accessKeyId: AWS_ACCESS_KEY_ID, secretAccessKey: AWS_SECRET_ACCESS_KEY } });
  const url = await getSignedUrl(client, new GetObjectCommand({ Bucket: "small-pikin-media", Key: key }), { expiresIn: 300 });
  return Response.json({ url, expiresIn: 300 });
}
