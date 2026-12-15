-- AlterEnum
ALTER TYPE "RequestStatus" ADD VALUE 'UNDER_ASSESSMENT';

-- AlterTable
ALTER TABLE "requests" ADD COLUMN     "assignedTeam" TEXT,
ADD COLUMN     "hodDecisionAt" TIMESTAMP(3),
ADD COLUMN     "hodDecisionById" TEXT,
ADD COLUMN     "triageNotes" TEXT,
ADD COLUMN     "triagedAt" TIMESTAMP(3),
ADD COLUMN     "triagedById" TEXT;

-- AddForeignKey
ALTER TABLE "requests" ADD CONSTRAINT "requests_hodDecisionById_fkey" FOREIGN KEY ("hodDecisionById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "requests" ADD CONSTRAINT "requests_triagedById_fkey" FOREIGN KEY ("triagedById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
