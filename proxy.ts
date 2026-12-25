import { auth } from "@/lib/auth/server";

export default auth.middleware({
  loginUrl: "/auth",
  // Shared birthday/story experiences must be reachable from their full slug URL.
  publicRoutes: ["/", "/s", "/s/*", "/api/health"],
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
