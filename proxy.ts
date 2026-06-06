import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function proxy(req) {
    // If the user is authenticated and accessing /admin, let them through
    return NextResponse.next();
  },
  {
    callbacks: {
      // Only allow access if a valid JWT token exists
      authorized: ({ token }) => !!token,
    },
    pages: {
      signIn: "/login",
    },
  }
);

// Apply this proxy ONLY to admin routes
export const config = {
  matcher: ["/admin/:path*"],
};
