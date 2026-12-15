export type RequestDetailsResponse = {
    data: {
        // Request base
        id: string;
        trackingId: string;
        title: string;
        type: 'defect' | 'enhancement';
        gearModule:
            | 'sales_customers'
            | 'purchasing_suppliers'
            | 'inventory_warehousing'
            | 'logistics_dispatching'
            | 'catalog_master_data'
            | 'worker_app'
            | 'courier_app'
            | 'other';
        businessImpact: 'critical' | 'high' | 'medium' | 'low';
        department: string;
        status:
            | 'draft'
            | 'pending_hod_approval'
            | 'pending_tech_review'
            | 'under_assessment'
            | 'declined'
            | 'deferred'
            | 'planned'
            | 'ready_for_dev'
            | 'in_progress'
            | 'testing'
            | 'pending_uat'
            | 'ready_for_release'
            | 'released'
            | 'rejected'
            | 'hod_rejected'
            | 'closed';
        requester: { id: string; name: string };
        currentOwner: { id: string; name: string };
        createdAt: string;
        updatedAt: string;

        // Request details
        otherModule: string | null;
        relatedRecordId: string | null;
        approvingHod: { id: string; name: string };

        defect: {
            affectedScreen: string;
            stepsToReproduce: string;
            actualResult: string;
            expectedResult: string;
            issueFrequency?: 'every_time' | 'often' | 'sometimes' | 'once' | 'not_sure';
            affectedUsers?: 'only_me' | 'my_team' | 'multiple_departments' | 'all_users' | 'not_sure';
            workaroundAvailable?: 'yes' | 'no' | 'not_sure';
            workaroundDescription: string;
            deviceBrowser?: 'chrome' | 'safari' | 'edge' | 'firefox' | 'iphone' | 'android';
            additionalNotes: string;
        } | null;

        enhancement: {
            currentProcess: string;
            requestedFunctionality: string;
            expectedBusinessOutcome: string;
            affectedDepartments: ('operations' | 'commercial' | 'logistics' | 'finance' | 'other')[];
            businessDeadlineReason: string;
            additionalDetails: string;
            preferredDeliveryDate: string | null;
        } | null;

        attachments: {
            id: string;
            name: string;
            size: number;
            mimeType: string;
            category: 'evidence' | 'supporting';
            url: string | null;
        }[];

        decisionHistory: {
            id: string;
            action: 'submitted' | 'approved' | 'rejected' | 'expedited' | 'assigned' | 'status_changed' | 'released';
            status:
                | 'draft'
                | 'pending_hod_approval'
                | 'pending_tech_review'
                | 'under_assessment'
                | 'declined'
                | 'deferred'
                | 'planned'
                | 'ready_for_dev'
                | 'in_progress'
                | 'testing'
                | 'pending_uat'
                | 'ready_for_release'
                | 'released'
                | 'rejected'
                | 'hod_rejected'
                | 'closed';
            actor: { id: string; name: string; role: string };
            comment: string | null;
            createdAt: string;
        }[];

        release: {
            version: string;
            releaseDate: string;
            notes: string | null;
        } | null;

        // Stage data recorded by the workflow screens, keyed by stage id
        workflowData: Record<string, Record<string, unknown>>;
    };
};
