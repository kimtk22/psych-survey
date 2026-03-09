/**
 * GET /api/admin/logs
 * 쿼리: from, to (ISO 날짜), limit, offset
 * 인증: X-Admin-Key 헤더 또는 관리자 로그인 쿠키
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/infrastructure/prisma";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export async function GET(request: NextRequest) {
  const ok = await isAdminAuthenticated(request);
  if (!ok) {
    return NextResponse.json({ error: "인증이 필요합니다." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const fromStr = searchParams.get("from");
  const toStr = searchParams.get("to");
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") ?? "20", 10)));
  const offset = Math.max(0, parseInt(searchParams.get("offset") ?? "0", 10));

  const where: { createdAt?: { gte?: Date; lte?: Date } } = {};
  if (fromStr) {
    const from = new Date(fromStr);
    if (!Number.isNaN(from.getTime())) {
      where.createdAt = { ...where.createdAt, gte: from };
    }
  }
  if (toStr) {
    const to = new Date(toStr);
    if (!Number.isNaN(to.getTime())) {
      where.createdAt = { ...where.createdAt, lte: to };
    }
  }

  const [logs, total] = await Promise.all([
    prisma.accessLog.findMany({
      where: Object.keys(where).length > 0 ? where : undefined,
      orderBy: { createdAt: "desc" },
      take: limit,
      skip: offset,
    }),
    prisma.accessLog.count({
      where: Object.keys(where).length > 0 ? where : undefined,
    }),
  ]);

  const entries = logs.map((row) => ({
    id: row.id,
    timestamp: row.createdAt.toISOString().replace("T", " ").slice(0, 19),
    ipOrId: row.ipOrId,
    path: row.path,
    completed: row.completed,
    hasError: row.hasError,
    errorMessage: row.errorMessage ?? undefined,
  }));

  return NextResponse.json({
    entries,
    total,
    limit,
    offset,
  });
}
