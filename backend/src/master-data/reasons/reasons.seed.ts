import { PrismaClient, ReasonType } from '@prisma/client';

// ------------------------------------------------------------
// MARK: Default Reasons
// ------------------------------------------------------------
export interface SeedReasonInput {
  type: ReasonType;
  label: string;
}

export const DEFAULT_REASONS: readonly SeedReasonInput[] = [
  // HOD Rejection (Owner: HOD)
  { type: ReasonType.HOD_REJECTION, label: 'Not aligned with department priorities' },
  { type: ReasonType.HOD_REJECTION, label: 'Insufficient business justification' },
  { type: ReasonType.HOD_REJECTION, label: 'Duplicate of an existing request' },
  { type: ReasonType.HOD_REJECTION, label: 'Workaround already exists' },

  // Feature Decline (Owner: Product)
  { type: ReasonType.FEATURE_DECLINE, label: 'Out of product roadmap scope' },
  { type: ReasonType.FEATURE_DECLINE, label: 'Low ROI compared to effort' },
  { type: ReasonType.FEATURE_DECLINE, label: 'Duplicate feature request' },
  { type: ReasonType.FEATURE_DECLINE, label: 'Requires process change instead of system change' },

  // Defect Decline (Owner: QA)
  { type: ReasonType.DEFECT_DECLINE, label: 'Working as designed' },
  { type: ReasonType.DEFECT_DECLINE, label: 'Cannot reproduce' },
  { type: ReasonType.DEFECT_DECLINE, label: 'Duplicate defect report' },
  { type: ReasonType.DEFECT_DECLINE, label: 'Invalid or incomplete reproduction steps' },
] as const;

// ------------------------------------------------------------
// MARK: Seed Reasons
// ------------------------------------------------------------
export async function seedReasons(prisma: PrismaClient): Promise<void> {
  for (const reason of DEFAULT_REASONS) {
    await prisma.reason.upsert({
      where: {
        type_label: {
          type: reason.type,
          label: reason.label,
        },
      },
      update: {},
      create: {
        type: reason.type,
        label: reason.label,
      },
    });
  }
}
