import { NextResponse, type NextRequest } from "next/server";
import { getAuth } from "@/lib/auth/server";

export default async function proxy(request: NextRequest) {
  try {
    return await getAuth().middleware({ loginUrl: "/auth/sign-in" })(request);
  } catch (error) {
    console.error("Auth proxy failed", error instanceof Error ? error.message : error);
    const url = new URL("/auth/sign-in", request.url);
    url.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
}

export const config = {
  matcher: ["/closet/:path*"],
};
