import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { randomUUID } from "node:crypto";
import { auth } from "@/lib/auth/server";

const allowed = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

export async function POST(request: Request) {
  const { data } = await auth.getSession();
  if (!data?.user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const { contentType, size } = await request.json();
  if (!allowed.has(contentType) || !Number.isFinite(size) || size <= 0 || size > 8 * 1024 * 1024) {
    return Response.json({ error: "Choose a JPG, PNG, WEBP or GIF image up to 8 MB." }, { status: 400 });
  }
  const { AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_ENDPOINT_URL_S3, AWS_REGION } = process.env;
  if (!AWS_ACCESS_KEY_ID || !AWS_SECRET_ACCESS_KEY || !AWS_ENDPOINT_URL_S3 || !AWS_REGION) {
    return Response.json({ error: "Private media storage is not configured on the app server." }, { status: 503 });
  }
  const bucket = "small-pikin-media";
  const key = `users/${data.user.id}/${randomUUID()}`;
  const client = new S3Client({
    region: AWS_REGION,
    endpoint: AWS_ENDPOINT_URL_S3,
    forcePathStyle: true,
    credentials: { accessKeyId: AWS_ACCESS_KEY_ID, secretAccessKey: AWS_SECRET_ACCESS_KEY },
  });
  const command = new PutObjectCommand({ Bucket: bucket, Key: key, ContentType: contentType });
  const uploadUrl = await getSignedUrl(client, command, { expiresIn: 300 });
  return Response.json({ key, uploadUrl, method: "PUT", headers: { "Content-Type": contentType } });
}
