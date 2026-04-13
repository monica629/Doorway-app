import { NextResponse } from "next/server";

import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const requestUrl = new URL(request.url);
  const supabase = await createSupabaseServerClient();

  await supabase.auth.signOut();

  const redirectTo = new URL("/login", requestUrl.origin);
  return NextResponse.redirect(redirectTo, { status: 303 });
}
