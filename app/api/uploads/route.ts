import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { randomUUID } from "node:crypto";
import { auth } from "@/lib/auth/server";

const allowed = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

export async function POST(request: Request) {
  try {
    const { data } = await auth.getSession();
    if (!data?.user) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return Response.json({ error: "Choose a photo to upload." }, { status: 400 });
    if (!allowed.has(file.type) || file.size <= 0 || file.size > 8 * 1024 * 1024) {
      return Response.json({ error: "Choose a JPG, PNG, WEBP or GIF image up to 8 MB." }, { status: 400 });
    }

    const { AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_ENDPOINT_URL_S3, AWS_REGION } = process.env;
    if (!AWS_ACCESS_KEY_ID || !AWS_SECRET_ACCESS_KEY || !AWS_ENDPOINT_URL_S3 || !AWS_REGION) {
      return Response.json({ error: "Private media storage is not configured on the app server." }, { status: 503 });
    }

    const key = `users/${data.user.id}/${randomUUID()}`;
    const client = new S3Client({
      region: AWS_REGION,
      endpoint: AWS_ENDPOINT_URL_S3,
      forcePathStyle: true,
      credentials: { accessKeyId: AWS_ACCESS_KEY_ID, secretAccessKey: AWS_SECRET_ACCESS_KEY },
    });
    await client.send(new PutObjectCommand({
      Bucket: "small-pikin-media",
      Key: key,
      Body: Buffer.from(await file.arrayBuffer()),
      ContentType: file.type,
    }));
    return Response.json({ key });
  } catch (error) {
    console.error("Private media upload failed:", error);
    return Response.json({ error: "The photo could not be saved to private storage. Please try again." }, { status: 500 });
  }
}
