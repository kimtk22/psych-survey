/**
 * GET /api/log/access?path=...
 * 검사 시작(/survey) 또는 결과 페이지(/result/xxx) 방문 시 로그 기록 (선택 호출)
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/infrastructure/prisma";

function getIpOrId(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  const realIp = req.headers.get("x-real-ip");
  if (forwarded) return forwarded.split(",")[0]?.trim() ?? "unknown";
  if (realIp) return realIp;
  return "unknown";
}

export async function GET(request: NextRequest) {
  const path = request.nextUrl.searchParams.get("path") ?? "/";
  const ipOrId = getIpOrId(request);

  try {
    await prisma.accessLog.create({
      data: {
        ipOrId,
        path,
        completed: false,
        hasError: false,
        errorMessage: null,
      },
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
