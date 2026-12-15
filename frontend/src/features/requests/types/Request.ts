export type RequestType = 'defect' | 'enhancement';

export type RequestStatus =
    | 'draft'
    | 'pending_hod_approval'
    | 'pending_tech_review'
    | 'under_assessment'
    | 'approved'
    | 'in_progress'
    | 'in_uat'
    | 'rejected'
    | 'hod_rejected'
    | 'closed';

export type GearModule =
    | 'sales_customers'
    | 'purchasing_suppliers'
    | 'inventory_warehousing'
    | 'logistics_dispatching'
    | 'catalog_master_data'
    | 'worker_app'
    | 'courier_app'
    | 'other';

export type BusinessImpact = 'critical' | 'high' | 'medium' | 'low';

export type RequestPerson = {
    id: string;
    name: string;
};

export type Request = {
    id: string;
    trackingId: string;
    title: string;
    type: RequestType;
    gearModule: GearModule;
    businessImpact: BusinessImpact;
    department: string;
    status: RequestStatus;
    requester: RequestPerson;
    currentOwner: RequestPerson;
    createdAt: string;
    updatedAt: string;
};
