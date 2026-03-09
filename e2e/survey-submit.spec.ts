/**
 * e2e: 설문 제출 API 및 동일 sessionId 재제출(upsert) 검증
 */

import { test, expect } from "@playwright/test";

const VALID_ANSWERS = {
  q1: "거의 없음",
  q2: ["집중이 잘 된다", "잠을 충분히 잔다"],
  q3: 5,
  q4: "만족",
  q5: 15,
};

function makeSessionId() {
  return `e2e-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

test.describe("POST /api/survey/submit", () => {
  test("유효한 sessionId와 answers로 제출 시 200과 resultId 반환", async ({ request }) => {
    const sessionId = makeSessionId();
    const res = await request.post("/api/survey/submit", {
      data: { sessionId, answers: VALID_ANSWERS },
    });
    expect(res.ok()).toBe(true);
    const json = await res.json();
    expect(json).toHaveProperty("resultId", sessionId);
  });

  test("동일 sessionId로 재제출 시 200 (upsert, 유니크 제약 없음)", async ({ request }) => {
    const sessionId = makeSessionId();
    const payload = { sessionId, answers: VALID_ANSWERS };

    const res1 = await request.post("/api/survey/submit", { data: payload });
    expect(res1.ok()).toBe(true);
    const json1 = await res1.json();
    expect(json1.resultId).toBe(sessionId);

    const res2 = await request.post("/api/survey/submit", { data: payload });
    expect(res2.ok()).toBe(true);
    const json2 = await res2.json();
    expect(json2.resultId).toBe(sessionId);
  });

  test("sessionId 누락 시 400", async ({ request }) => {
    const res = await request.post("/api/survey/submit", {
      data: { answers: VALID_ANSWERS },
    });
    expect(res.status()).toBe(400);
  });

  test("answers 누락 시 400", async ({ request }) => {
    const res = await request.post("/api/survey/submit", {
      data: { sessionId: makeSessionId() },
    });
    expect(res.status()).toBe(400);
  });
});

test.describe("GET /api/pdf/[id]", () => {
  test("저장된 결과의 sessionId로 PDF 요청 시 200과 application/pdf", async ({
    request,
  }) => {
    const sessionId = makeSessionId();
    await request.post("/api/survey/submit", {
      data: { sessionId, answers: VALID_ANSWERS },
    });

    const res = await request.get(`/api/pdf/${sessionId}`);
    expect(res.ok()).toBe(true);
    expect(res.headers()["content-type"]).toContain("application/pdf");
  });

  test("존재하지 않는 sessionId로 PDF 요청 시 404", async ({ request }) => {
    const res = await request.get("/api/pdf/nonexistent-session-id-12345");
    expect(res.status()).toBe(404);
  });
});
