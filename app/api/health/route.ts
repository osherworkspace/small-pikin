export async function GET() {
  return Response.json({
    app: "small-pikin",
    status: "ok",
    databaseConfigured: Boolean(process.env.DATABASE_URL),
    authConfigured: Boolean(process.env.NEON_AUTH_BASE_URL && process.env.NEON_AUTH_COOKIE_SECRET),
  });
}
