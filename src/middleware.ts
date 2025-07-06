import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Những route cần bảo vệ (phải login)
const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",
  "/settings(.*)",
  "/api/(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
  // Nếu route cần bảo vệ mà chưa login → redirect
  if (isProtectedRoute(req) && !(await auth()).userId) {
    return NextResponse.redirect(new URL("/sign-in", req.url));
  }

  // Ngược lại, tiếp tục xử lý
  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|dashboard|settings)(.*)",
  ],
};
