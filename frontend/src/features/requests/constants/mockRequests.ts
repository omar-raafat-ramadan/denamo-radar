import type { Request, RequestPerson } from '../types/Request';

export const currentUser: RequestPerson & {
    isHod: boolean;
    /** Admins manage master data (departments, rejection reasons, users). */
    isAdmin: boolean;
    department: string;
    approvingHod: RequestPerson;
    assignedDepartments: string[];
} = {
    id: 'u-1',
    name: 'Mona Adel',
    isHod: true,
    isAdmin: true,
    department: 'Commercial – Sales',
    approvingHod: { id: 'o-1', name: 'Ahmed Samir' },
    assignedDepartments: ['Sales', 'Logistics', 'Procurement', 'Finance'],
};

export const team: Record<string, RequestPerson> = {
    mona: { id: 'u-1', name: 'Mona Adel' },
    omar: { id: 'u-2', name: 'Omar Hassan' },
    salma: { id: 'u-3', name: 'Salma Nabil' },
    karim: { id: 'u-4', name: 'Karim Mostafa' },
};

export const requestOwners: Record<string, RequestPerson> = {
    hod: { id: 'o-1', name: 'Ahmed Samir' },
    analyst: { id: 'o-2', name: 'Nadia Farouk' },
    dev: { id: 'o-3', name: 'Youssef Tarek' },
    qa: { id: 'o-4', name: 'Laila Hamdy' },
    tech: { id: 'o-5', name: 'Technology team' },
};

export const mockRequests: Request[] = [
    { id: '124', trackingId: 'GP-000124', title: 'Cannot confirm sales order', type: 'defect', gearModule: 'sales_customers', businessImpact: 'critical', department: 'Sales', status: 'pending_tech_review', requester: team.mona, currentOwner: requestOwners.tech, createdAt: '2026-12-14T09:12:00Z', updatedAt: '2026-12-15T08:40:00Z' },
    { id: '125', trackingId: 'GP-000125', title: 'Bulk SO approval', type: 'enhancement', gearModule: 'sales_customers', businessImpact: 'high', department: 'Sales', status: 'under_assessment', requester: team.mona, currentOwner: requestOwners.analyst, createdAt: '2026-12-11T11:30:00Z', updatedAt: '2026-12-14T15:05:00Z' },
    { id: '126', trackingId: 'GP-000126', title: 'Inventory quantity mismatch', type: 'defect', gearModule: 'inventory_warehousing', businessImpact: 'high', department: 'Warehouse', status: 'testing', requester: team.mona, currentOwner: requestOwners.dev, createdAt: '2026-12-08T07:45:00Z', updatedAt: '2026-12-13T12:20:00Z' },
    { id: '127', trackingId: 'GP-000127', title: 'Improve dispatch report', type: 'enhancement', gearModule: 'logistics_dispatching', businessImpact: 'medium', department: 'Logistics', status: 'closed', requester: team.mona, currentOwner: requestOwners.qa, createdAt: '2026-11-20T10:00:00Z', updatedAt: '2026-12-02T16:10:00Z' },
    { id: '128', trackingId: 'GP-000128', title: 'Add customer credit limit warning on SO entry', type: 'enhancement', gearModule: 'sales_customers', businessImpact: 'medium', department: 'Sales', status: 'draft', requester: team.mona, currentOwner: team.mona, createdAt: '2026-12-15T06:55:00Z', updatedAt: '2026-12-15T06:55:00Z' },
    { id: '129', trackingId: 'GP-000129', title: 'Purchase order PDF shows wrong tax rate', type: 'defect', gearModule: 'purchasing_suppliers', businessImpact: 'high', department: 'Procurement', status: 'ready_for_release', requester: team.mona, currentOwner: requestOwners.qa, createdAt: '2026-12-01T13:15:00Z', updatedAt: '2026-12-12T09:30:00Z' },
    { id: '130', trackingId: 'GP-000130', title: 'Auto-reconcile bank statements', type: 'enhancement', gearModule: 'catalog_master_data', businessImpact: 'medium', department: 'Finance', status: 'planned', requester: team.mona, currentOwner: requestOwners.dev, createdAt: '2026-11-28T08:20:00Z', updatedAt: '2026-12-10T11:45:00Z' },
    { id: '131', trackingId: 'GP-000131', title: 'Stock transfer stuck in "posting" state', type: 'defect', gearModule: 'inventory_warehousing', businessImpact: 'critical', department: 'Warehouse', status: 'in_progress', requester: team.mona, currentOwner: requestOwners.dev, createdAt: '2026-12-09T14:05:00Z', updatedAt: '2026-12-15T07:10:00Z' },
    { id: '132', trackingId: 'GP-000132', title: 'Leave balance export to Excel', type: 'enhancement', gearModule: 'worker_app', businessImpact: 'low', department: 'Human Resources', status: 'rejected', requester: team.mona, currentOwner: requestOwners.hod, createdAt: '2026-11-15T09:40:00Z', updatedAt: '2026-11-18T10:00:00Z' },
    { id: '133', trackingId: 'GP-000133', title: 'Delivery note missing driver signature field', type: 'enhancement', gearModule: 'logistics_dispatching', businessImpact: 'low', department: 'Logistics', status: 'pending_hod_approval', requester: team.mona, currentOwner: requestOwners.hod, createdAt: '2026-12-13T12:00:00Z', updatedAt: '2026-12-13T12:00:00Z' },
    { id: '134', trackingId: 'GP-000134', title: 'Invoice numbering resets every month', type: 'defect', gearModule: 'catalog_master_data', businessImpact: 'high', department: 'Finance', status: 'closed', requester: team.mona, currentOwner: requestOwners.qa, createdAt: '2026-11-05T08:00:00Z', updatedAt: '2026-11-22T14:30:00Z' },
    { id: '135', trackingId: 'GP-000135', title: 'Supplier portal onboarding flow', type: 'enhancement', gearModule: 'purchasing_suppliers', businessImpact: 'medium', department: 'Procurement', status: 'pending_hod_approval', requester: team.mona, currentOwner: requestOwners.hod, createdAt: '2026-12-12T10:25:00Z', updatedAt: '2026-12-14T09:00:00Z' },
    { id: '136', trackingId: 'GP-000136', title: 'Price list import fails for large files', type: 'defect', gearModule: 'sales_customers', businessImpact: 'high', department: 'Sales', status: 'under_assessment', requester: team.omar, currentOwner: requestOwners.analyst, createdAt: '2026-12-10T09:00:00Z', updatedAt: '2026-12-14T11:15:00Z' },
    { id: '137', trackingId: 'GP-000137', title: 'Batch expiry alerts for warehouse managers', type: 'enhancement', gearModule: 'inventory_warehousing', businessImpact: 'medium', department: 'Warehouse', status: 'ready_for_dev', requester: team.salma, currentOwner: requestOwners.dev, createdAt: '2026-12-03T10:10:00Z', updatedAt: '2026-12-11T13:40:00Z' },
    { id: '138', trackingId: 'GP-000138', title: 'Return order total ignores discounts', type: 'defect', gearModule: 'sales_customers', businessImpact: 'critical', department: 'Sales', status: 'pending_tech_review', requester: team.karim, currentOwner: requestOwners.tech, createdAt: '2026-12-14T15:30:00Z', updatedAt: '2026-12-15T09:05:00Z' },
    { id: '139', trackingId: 'GP-000139', title: 'Route planning view for dispatchers', type: 'enhancement', gearModule: 'logistics_dispatching', businessImpact: 'medium', department: 'Logistics', status: 'released', requester: team.omar, currentOwner: requestOwners.qa, createdAt: '2026-11-10T07:30:00Z', updatedAt: '2026-11-30T12:00:00Z' },
    { id: '140', trackingId: 'GP-000140', title: 'Payroll slip shows previous month allowances', type: 'defect', gearModule: 'worker_app', businessImpact: 'high', department: 'Human Resources', status: 'pending_uat', requester: team.salma, currentOwner: requestOwners.qa, createdAt: '2026-12-02T11:00:00Z', updatedAt: '2026-12-13T08:50:00Z' },
    { id: '141', trackingId: 'GP-000141', title: 'Approval matrix for purchase requisitions', type: 'enhancement', gearModule: 'purchasing_suppliers', businessImpact: 'high', department: 'Procurement', status: 'planned', requester: team.karim, currentOwner: requestOwners.dev, createdAt: '2026-11-25T09:45:00Z', updatedAt: '2026-12-09T10:30:00Z' },
    { id: '142', trackingId: 'GP-000142', title: 'Cost center dropdown is slow to load', type: 'defect', gearModule: 'catalog_master_data', businessImpact: 'low', department: 'Finance', status: 'pending_hod_approval', requester: team.omar, currentOwner: team.mona, createdAt: '2026-12-11T14:20:00Z', updatedAt: '2026-12-12T16:00:00Z' },
    { id: '143', trackingId: 'GP-000143', title: 'Cycle count mobile scanning', type: 'enhancement', gearModule: 'inventory_warehousing', businessImpact: 'medium', department: 'Warehouse', status: 'rejected', requester: team.salma, currentOwner: requestOwners.hod, createdAt: '2026-11-12T08:15:00Z', updatedAt: '2026-11-16T09:20:00Z' },
];
