-- CreateEnum
CREATE TYPE "DevelopmentPlanType" AS ENUM ('BACKLOG', 'SPRINT');

-- AlterTable
ALTER TABLE "requests" ADD COLUMN     "assignedDeveloperId" TEXT,
ADD COLUMN     "codeReviewCompleted" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "codeReviewNotes" TEXT,
ADD COLUMN     "developmentCompletedAt" TIMESTAMP(3),
ADD COLUMN     "developmentNotes" TEXT,
ADD COLUMN     "developmentPlanType" "DevelopmentPlanType",
ADD COLUMN     "developmentStartedAt" TIMESTAMP(3),
ADD COLUMN     "implementationCompleted" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "implementationNotes" TEXT,
ADD COLUMN     "pullRequestUrl" TEXT,
ADD COLUMN     "scheduledAt" TIMESTAMP(3),
ADD COLUMN     "scheduledById" TEXT,
ADD COLUMN     "sprintName" TEXT,
ADD COLUMN     "targetCompletionDate" TIMESTAMP(3),
ADD COLUMN     "targetStartDate" TIMESTAMP(3);

-- CreateIndex
CREATE INDEX "requests_assignedDeveloperId_status_idx" ON "requests"("assignedDeveloperId", "status");

-- AddForeignKey
ALTER TABLE "requests" ADD CONSTRAINT "requests_assignedDeveloperId_fkey" FOREIGN KEY ("assignedDeveloperId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "requests" ADD CONSTRAINT "requests_scheduledById_fkey" FOREIGN KEY ("scheduledById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
