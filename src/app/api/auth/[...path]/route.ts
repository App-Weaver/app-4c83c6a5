import type { NextRequest } from "next/server";
import { getAuth } from "@/lib/auth/server";

type Context = { params: Promise<{ path: string[] }> };

export function GET(request: NextRequest, context: Context) {
  return getAuth().handler().GET(request, context);
}

export function POST(request: NextRequest, context: Context) {
  return getAuth().handler().POST(request, context);
}
