-- CreateEnum
CREATE TYPE "ReasonType" AS ENUM ('HOD_REJECTION', 'FEATURE_DECLINE', 'DEFECT_DECLINE');

-- CreateEnum
CREATE TYPE "BusinessImpact" AS ENUM ('CRITICAL', 'HIGH', 'MEDIUM', 'LOW');

-- CreateEnum
CREATE TYPE "TechnicalSeverity" AS ENUM ('CRITICAL', 'HIGH', 'MEDIUM', 'LOW');

-- CreateEnum
CREATE TYPE "AffectedDepartmentOption" AS ENUM ('OPERATIONS', 'COMMERCIAL', 'LOGISTICS', 'FINANCE', 'OTHER');

-- CreateEnum
CREATE TYPE "RequestType" AS ENUM ('DEFECT', 'FEATURE');

-- CreateEnum
CREATE TYPE "RequestStatus" AS ENUM ('DRAFT', 'PENDING_HOD_APPROVAL', 'PENDING_TECH_REVIEW', 'HOD_REJECTED', 'PENDING_PRODUCT_TRIAGE', 'FEATURE_DECLINED', 'DEFECT_DECLINED', 'DEFERRED', 'IN_PROGRESS', 'IN_QA', 'PENDING_UAT', 'PENDING_RELEASE_APPROVAL', 'RELEASED', 'CLOSED');

-- CreateTable
CREATE TABLE "permissions" (
    "id" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "permissions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "role_permissions" (
    "id" TEXT NOT NULL,
    "role" "Role" NOT NULL,
    "permissionId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "role_permissions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "gear_modules" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "isOther" BOOLEAN NOT NULL DEFAULT false,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "gear_modules_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "reasons" (
    "id" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "type" "ReasonType" NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "reasons_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "request_counters" (
    "type" "RequestType" NOT NULL,
    "lastNumber" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "request_counters_pkey" PRIMARY KEY ("type")
);

-- CreateTable
CREATE TABLE "requests" (
    "id" TEXT NOT NULL,
    "trackingId" TEXT,
    "type" "RequestType" NOT NULL,
    "status" "RequestStatus" NOT NULL DEFAULT 'DRAFT',
    "requesterId" TEXT NOT NULL,
    "departmentId" TEXT NOT NULL,
    "approvingHodId" TEXT,
    "currentOwnerId" TEXT,
    "gearModuleId" TEXT,
    "gearModuleOther" TEXT,
    "title" TEXT,
    "businessImpact" "BusinessImpact",
    "technicalSeverity" "TechnicalSeverity",
    "relatedRecordId" TEXT,
    "additionalNotes" TEXT,
    "affectedScreen" TEXT,
    "stepsToReproduce" TEXT,
    "actualResult" TEXT,
    "expectedResult" TEXT,
    "issueFrequency" TEXT,
    "whoIsAffected" TEXT,
    "deviceBrowser" TEXT,
    "workaroundAvailable" BOOLEAN,
    "workaroundDescription" TEXT,
    "currentProcessPainPoint" TEXT,
    "requestedFunctionality" TEXT,
    "expectedBusinessOutcome" TEXT,
    "affectedDepartments" "AffectedDepartmentOption"[],
    "affectedDepartmentsOther" TEXT,
    "preferredDeliveryDate" TIMESTAMP(3),
    "businessDeadlineReason" TEXT,
    "decisionReasonId" TEXT,
    "decisionComment" TEXT,
    "releaseVersion" TEXT,
    "releaseNotes" TEXT,
    "releasedAt" TIMESTAMP(3),
    "submittedAt" TIMESTAMP(3),
    "hodApprovedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "requests_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "request_attachments" (
    "id" TEXT NOT NULL,
    "requestId" TEXT NOT NULL,
    "uploadedById" TEXT NOT NULL,
    "originalName" TEXT NOT NULL,
    "storedName" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "size" INTEGER NOT NULL,
    "storagePath" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "request_attachments_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "permissions_key_key" ON "permissions"("key");

-- CreateIndex
CREATE INDEX "role_permissions_role_idx" ON "role_permissions"("role");

-- CreateIndex
CREATE UNIQUE INDEX "role_permissions_role_permissionId_key" ON "role_permissions"("role", "permissionId");

-- CreateIndex
CREATE UNIQUE INDEX "gear_modules_name_key" ON "gear_modules"("name");

-- CreateIndex
CREATE UNIQUE INDEX "reasons_type_label_key" ON "reasons"("type", "label");

-- CreateIndex
CREATE UNIQUE INDEX "requests_trackingId_key" ON "requests"("trackingId");

-- CreateIndex
CREATE INDEX "requests_requesterId_status_idx" ON "requests"("requesterId", "status");

-- CreateIndex
CREATE INDEX "requests_departmentId_status_idx" ON "requests"("departmentId", "status");

-- CreateIndex
CREATE INDEX "requests_type_status_idx" ON "requests"("type", "status");

-- CreateIndex
CREATE INDEX "requests_gearModuleId_idx" ON "requests"("gearModuleId");

-- CreateIndex
CREATE INDEX "requests_submittedAt_idx" ON "requests"("submittedAt");

-- CreateIndex
CREATE INDEX "request_attachments_requestId_idx" ON "request_attachments"("requestId");

-- AddForeignKey
ALTER TABLE "role_permissions" ADD CONSTRAINT "role_permissions_permissionId_fkey" FOREIGN KEY ("permissionId") REFERENCES "permissions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "requests" ADD CONSTRAINT "requests_requesterId_fkey" FOREIGN KEY ("requesterId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "requests" ADD CONSTRAINT "requests_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES "departments"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "requests" ADD CONSTRAINT "requests_approvingHodId_fkey" FOREIGN KEY ("approvingHodId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "requests" ADD CONSTRAINT "requests_currentOwnerId_fkey" FOREIGN KEY ("currentOwnerId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "requests" ADD CONSTRAINT "requests_gearModuleId_fkey" FOREIGN KEY ("gearModuleId") REFERENCES "gear_modules"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "requests" ADD CONSTRAINT "requests_decisionReasonId_fkey" FOREIGN KEY ("decisionReasonId") REFERENCES "reasons"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "request_attachments" ADD CONSTRAINT "request_attachments_requestId_fkey" FOREIGN KEY ("requestId") REFERENCES "requests"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "request_attachments" ADD CONSTRAINT "request_attachments_uploadedById_fkey" FOREIGN KEY ("uploadedById") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
