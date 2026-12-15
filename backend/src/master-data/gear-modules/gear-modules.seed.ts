import { PrismaClient } from '@prisma/client';

// ------------------------------------------------------------
// MARK: Default Gear Modules
// ------------------------------------------------------------
export interface SeedGearModuleInput {
  name: string;
  isOther?: boolean;
  sortOrder: number;
}

export const DEFAULT_GEAR_MODULES: readonly SeedGearModuleInput[] = [
  { name: 'Sales & Customers', sortOrder: 1 },
  { name: 'Purchasing & Suppliers', sortOrder: 2 },
  { name: 'Inventory & Warehousing', sortOrder: 3 },
  { name: 'Logistics & Dispatching', sortOrder: 4 },
  { name: 'Catalog & Master Data', sortOrder: 5 },
  { name: 'Worker App', sortOrder: 6 },
  { name: 'Courier App', sortOrder: 7 },
  { name: 'Other', isOther: true, sortOrder: 8 },
] as const;

// ------------------------------------------------------------
// MARK: Seed Gear Modules
// ------------------------------------------------------------
export async function seedGearModules(prisma: PrismaClient): Promise<void> {
  for (const mod of DEFAULT_GEAR_MODULES) {
    await prisma.gearModule.upsert({
      where: { name: mod.name },
      update: {
        isOther: mod.isOther ?? false,
        sortOrder: mod.sortOrder,
      },
      create: {
        name: mod.name,
        isOther: mod.isOther ?? false,
        sortOrder: mod.sortOrder,
      },
    });
  }
}
