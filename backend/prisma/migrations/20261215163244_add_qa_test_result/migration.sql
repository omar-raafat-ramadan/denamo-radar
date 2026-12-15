-- CreateEnum
CREATE TYPE "QaResultStatus" AS ENUM ('PASSED', 'FAILED');

-- CreateTable
CREATE TABLE "qa_test_results" (
    "id" TEXT NOT NULL,
    "requestId" TEXT NOT NULL,
    "testedById" TEXT NOT NULL,
    "status" "QaResultStatus" NOT NULL,
    "acceptanceCriteriaVerified" BOOLEAN NOT NULL DEFAULT false,
    "regressionTestingCompleted" BOOLEAN NOT NULL DEFAULT false,
    "notes" TEXT,
    "failureDetails" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "qa_test_results_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "qa_test_results_requestId_createdAt_idx" ON "qa_test_results"("requestId", "createdAt");

-- AddForeignKey
ALTER TABLE "qa_test_results" ADD CONSTRAINT "qa_test_results_requestId_fkey" FOREIGN KEY ("requestId") REFERENCES "requests"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "qa_test_results" ADD CONSTRAINT "qa_test_results_testedById_fkey" FOREIGN KEY ("testedById") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
