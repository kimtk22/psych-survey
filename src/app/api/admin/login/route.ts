/**
 * POST /api/admin/login
 * body: { password } — ADMIN_SECRET과 일치하면 쿠키 발급
 */

import { NextRequest, NextResponse } from "next/server";
import { getAdminCookieName } from "@/lib/adminAuth";

export async function POST(request: NextRequest) {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "관리자 기능이 비활성화되어 있습니다." }, { status: 503 });
  }

  let body: { password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "body가 필요합니다." }, { status: 400 });
  }

  const password = body.password;
  if (password !== secret) {
    return NextResponse.json({ error: "비밀번호가 올바르지 않습니다." }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(getAdminCookieName(), secret, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24, // 24시간
    path: "/",
  });
  return res;
}
