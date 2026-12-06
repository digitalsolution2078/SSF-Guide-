-- CreateTable
CREATE TABLE "AiAnswerReport" (
    "id" TEXT NOT NULL,
    "question" TEXT NOT NULL,
    "answer" TEXT NOT NULL,
    "reason" TEXT NOT NULL,
    "note" TEXT,
    "locale" TEXT,
    "status" TEXT NOT NULL DEFAULT 'OPEN',
    "ipHash" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AiAnswerReport_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "AiAnswerReport_status_createdAt_idx" ON "AiAnswerReport"("status", "createdAt");
