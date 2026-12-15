-- AlterTable
ALTER TABLE "requests" ADD COLUMN     "closedAt" TIMESTAMP(3),
ADD COLUMN     "closedById" TEXT,
ADD COLUMN     "productionVerificationNotes" TEXT,
ADD COLUMN     "productionVerified" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "releaseApprovalNotes" TEXT,
ADD COLUMN     "releaseApprovedAt" TIMESTAMP(3),
ADD COLUMN     "releaseApprovedById" TEXT,
ADD COLUMN     "releasedById" TEXT;

-- AddForeignKey
ALTER TABLE "requests" ADD CONSTRAINT "requests_releaseApprovedById_fkey" FOREIGN KEY ("releaseApprovedById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "requests" ADD CONSTRAINT "requests_releasedById_fkey" FOREIGN KEY ("releasedById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "requests" ADD CONSTRAINT "requests_closedById_fkey" FOREIGN KEY ("closedById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
