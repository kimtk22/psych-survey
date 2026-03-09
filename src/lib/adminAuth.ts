/**
 * 관리자 인증: ADMIN_SECRET 환경변수와 헤더/쿠키 비교
 */

import { cookies } from "next/headers";

const ADMIN_COOKIE_NAME = "admin_session";

/** 요청이 유효한 관리자 인증을 갖았는지 확인 (헤더 X-Admin-Key 또는 쿠키) */
export async function isAdminAuthenticated(request: Request): Promise<boolean> {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) return false;

  const key = request.headers.get("x-admin-key");
  if (key === secret) return true;

  const cookieStore = await cookies();
  const cookie = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (cookie === secret) return true;

  return false;
}

/** 관리자 쿠키 이름 (로그인 시 설정) */
export function getAdminCookieName(): string {
  return ADMIN_COOKIE_NAME;
}
