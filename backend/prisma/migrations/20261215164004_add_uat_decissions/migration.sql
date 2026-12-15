-- CreateEnum
CREATE TYPE "UatResultStatus" AS ENUM ('APPROVED', 'REJECTED');

-- AlterEnum
ALTER TYPE "RequestStatus" ADD VALUE 'READY_FOR_RELEASE';

-- AlterTable
ALTER TABLE "requests" ADD COLUMN     "uatApprovedAt" TIMESTAMP(3),
ADD COLUMN     "uatApprovedById" TEXT;

-- CreateTable
CREATE TABLE "uat_results" (
    "id" TEXT NOT NULL,
    "requestId" TEXT NOT NULL,
    "decidedById" TEXT NOT NULL,
    "status" "UatResultStatus" NOT NULL,
    "feedback" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "uat_results_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "uat_results_requestId_createdAt_idx" ON "uat_results"("requestId", "createdAt");

-- AddForeignKey
ALTER TABLE "requests" ADD CONSTRAINT "requests_uatApprovedById_fkey" FOREIGN KEY ("uatApprovedById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "uat_results" ADD CONSTRAINT "uat_results_requestId_fkey" FOREIGN KEY ("requestId") REFERENCES "requests"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "uat_results" ADD CONSTRAINT "uat_results_decidedById_fkey" FOREIGN KEY ("decidedById") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
