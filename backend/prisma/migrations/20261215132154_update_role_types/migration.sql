/*
  Warnings:

  - The values [EMPLOYEE,HOD] on the enum `Role` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "Role_new" AS ENUM ('ADMIN', 'REQUESTER', 'DEPARTMENT_HOD', 'PRODUCT_OWNER', 'ENGINEERING_MANAGER', 'TECH_HOD', 'DEVELOPER', 'QA_ENGINEER', 'HOD_DELEGATE');
ALTER TABLE "public"."users" ALTER COLUMN "role" DROP DEFAULT;
ALTER TABLE "users" ALTER COLUMN "role" TYPE "Role_new" USING ("role"::text::"Role_new");
ALTER TYPE "Role" RENAME TO "Role_old";
ALTER TYPE "Role_new" RENAME TO "Role";
DROP TYPE "public"."Role_old";
ALTER TABLE "users" ALTER COLUMN "role" SET DEFAULT 'REQUESTER';
COMMIT;

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "name" TEXT,
ALTER COLUMN "role" SET DEFAULT 'REQUESTER';
