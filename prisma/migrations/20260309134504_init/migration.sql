-- CreateTable
CREATE TABLE "Response" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "sessionId" TEXT NOT NULL,
    "questionId" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "SurveyResult" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "sessionId" TEXT NOT NULL,
    "totalScore" REAL NOT NULL,
    "dimensions" TEXT NOT NULL,
    "summaryInterpretation" TEXT NOT NULL,
    "rawScores" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "AccessLog" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "ipOrId" TEXT NOT NULL,
    "path" TEXT NOT NULL,
    "completed" BOOLEAN NOT NULL,
    "hasError" BOOLEAN NOT NULL,
    "errorMessage" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE INDEX "Response_sessionId_idx" ON "Response"("sessionId");

-- CreateIndex
CREATE INDEX "Response_questionId_idx" ON "Response"("questionId");

-- CreateIndex
CREATE UNIQUE INDEX "SurveyResult_sessionId_key" ON "SurveyResult"("sessionId");

-- CreateIndex
CREATE INDEX "SurveyResult_sessionId_idx" ON "SurveyResult"("sessionId");

-- CreateIndex
CREATE INDEX "SurveyResult_createdAt_idx" ON "SurveyResult"("createdAt");

-- CreateIndex
CREATE INDEX "AccessLog_createdAt_idx" ON "AccessLog"("createdAt");

-- CreateIndex
CREATE INDEX "AccessLog_path_idx" ON "AccessLog"("path");
