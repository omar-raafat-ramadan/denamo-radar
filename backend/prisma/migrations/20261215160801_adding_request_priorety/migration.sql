-- CreateEnum
CREATE TYPE "RequestPriority" AS ENUM ('CRITICAL', 'HIGH', 'MEDIUM', 'LOW');

-- CreateEnum
CREATE TYPE "PrioritizationDecision" AS ENUM ('APPROVE', 'DEFER', 'DECLINE');

-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "RequestStatus" ADD VALUE 'ASSESSED';
ALTER TYPE "RequestStatus" ADD VALUE 'APPROVED_FOR_PLANNING';
ALTER TYPE "RequestStatus" ADD VALUE 'PLANNED';

-- AlterTable
ALTER TABLE "requests" ADD COLUMN     "acceptanceCriteria" TEXT,
ADD COLUMN     "assessedAt" TIMESTAMP(3),
ADD COLUMN     "assessedById" TEXT,
ADD COLUMN     "deferralReason" TEXT,
ADD COLUMN     "definitionOfReadyConfirmed" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "estimatedEffort" TEXT,
ADD COLUMN     "finalizedSpecification" TEXT,
ADD COLUMN     "isReproducible" BOOLEAN,
ADD COLUMN     "plannedAt" TIMESTAMP(3),
ADD COLUMN     "plannedById" TEXT,
ADD COLUMN     "prioritizationDecision" "PrioritizationDecision",
ADD COLUMN     "prioritizedAt" TIMESTAMP(3),
ADD COLUMN     "prioritizedById" TEXT,
ADD COLUMN     "priority" "RequestPriority",
ADD COLUMN     "readinessDependencies" TEXT,
ADD COLUMN     "reproducibilityNotes" TEXT,
ADD COLUMN     "stakeholdersConsulted" TEXT,
ADD COLUMN     "technicalDependencies" TEXT,
ADD COLUMN     "technicalImpact" TEXT,
ADD COLUMN     "technicalRisks" TEXT;

-- AddForeignKey
ALTER TABLE "requests" ADD CONSTRAINT "requests_assessedById_fkey" FOREIGN KEY ("assessedById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "requests" ADD CONSTRAINT "requests_prioritizedById_fkey" FOREIGN KEY ("prioritizedById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "requests" ADD CONSTRAINT "requests_plannedById_fkey" FOREIGN KEY ("plannedById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
