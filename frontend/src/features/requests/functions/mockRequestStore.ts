import dayjs from 'dayjs';

import { currentUser, mockRequests, requestOwners } from '../constants/mockRequests';
import type { UpdateRequestRequestBody } from '../types/CreateRequestRequestBody';
import type { Request, RequestPerson, RequestStatus } from '../types/Request';
import type { RequestAttachment, RequestDecision, RequestDetails } from '../types/RequestDetails';

/**
 * In-memory stand-in for the requests API. Created, edited and decided requests live here until the page reloads.
 * Delete this file once the API is integrated.
 */
const savedDetails = new Map<string, RequestDetails>();

const roles = {
    requester: 'Requester',
    hod: 'Department HOD',
    tech: 'Technology triage',
    analyst: 'Product analyst',
    dev: 'Developer',
    qa: 'QA engineer',
    system: 'System',
};

function person(owner: RequestPerson, role: string): RequestDecision['actor'] {
    return { ...owner, role };
}

function spreadDates(from: string, to: string, count: number): string[] {
    const start = dayjs(from);
    const step = Math.max(dayjs(to).diff(start, 'minute'), count) / Math.max(count - 1, 1);
    return Array.from({ length: count }, (_, index) => start.add(Math.round(step * index), 'minute').toISOString());
}

function getApprovingHod(request: Request): RequestPerson {
    return request.requester.id === currentUser.id ? currentUser.approvingHod : { id: currentUser.id, name: currentUser.name };
}

export function isExpedited(request: Pick<Request, 'type' | 'businessImpact'>): boolean {
    return request.type === 'defect' && request.businessImpact === 'critical';
}

export function getSubmittedRouting(request: Pick<Request, 'type' | 'businessImpact' | 'requester'>): {
    status: RequestStatus;
    currentOwner: RequestDecision['actor'];
} {
    if (isExpedited(request)) return { status: 'pending_tech_review', currentOwner: person(requestOwners.tech, roles.tech) };
    const hod = request.requester.id === currentUser.id ? currentUser.approvingHod : { id: currentUser.id, name: currentUser.name };
    return { status: 'pending_hod_approval', currentOwner: person(hod, roles.hod) };
}

function buildDecisionHistory(request: Request, approvingHod: RequestPerson): RequestDecision[] {
    if (request.status === 'draft') return [];

    const hod = person(approvingHod, roles.hod);
    const reviewer = request.type === 'defect' ? person(requestOwners.tech, roles.tech) : person(requestOwners.analyst, roles.analyst);
    const expedited = isExpedited(request);

    const steps: Omit<RequestDecision, 'id' | 'createdAt'>[] = [
        { action: 'submitted', status: expedited ? 'pending_tech_review' : 'pending_hod_approval', actor: person(request.requester, roles.requester), comment: null },
    ];

    if (expedited) {
        steps.push({
            action: 'expedited',
            status: 'pending_tech_review',
            actor: person({ id: 'system', name: 'Denamo Radar' }, roles.system),
            comment: `Critical defect routed straight to Technology triage. ${approvingHod.name} was notified.`,
        });
    }

    if (request.status === 'rejected') {
        steps.push({
            action: 'rejected',
            status: 'rejected',
            actor: hod,
            comment: 'Not a priority this quarter. Please resubmit with the expected savings quantified.',
        });
    }

    const progress: RequestStatus[] = [
        'under_assessment',
        'planned',
        'ready_for_dev',
        'in_progress',
        'testing',
        'pending_uat',
        'ready_for_release',
        'released',
        'closed',
    ];
    const reached = progress.indexOf(request.status);
    const techHead = person(requestOwners.tech, roles.tech);

    if ((reached >= 0 || request.status === 'pending_tech_review') && !expedited) {
        steps.push({ action: 'approved', status: 'pending_tech_review', actor: hod, comment: 'Valid business need. Approved for triage.' });
    }
    if (reached >= 0) {
        steps.push({ action: 'approved', status: 'under_assessment', actor: reviewer, comment: 'Request is complete. Proceeding to assessment.' });
    }
    if (reached >= 1) {
        steps.push({ action: 'approved', status: 'planned', actor: techHead, comment: 'Scope confirmed and approved for planning.' });
    }
    if (reached >= 2) {
        steps.push({ action: 'status_changed', status: 'ready_for_dev', actor: person(requestOwners.analyst, roles.analyst), comment: 'Definition of Ready complete.' });
    }
    if (reached >= 3) {
        steps.push({ action: 'assigned', status: 'in_progress', actor: person(requestOwners.dev, roles.dev), comment: 'Picked up for development.' });
    }
    if (reached >= 4) {
        steps.push({ action: 'status_changed', status: 'testing', actor: person(requestOwners.dev, roles.dev), comment: 'Code review completed. Sent to QA.' });
    }
    if (reached >= 5) {
        steps.push({ action: 'approved', status: 'pending_uat', actor: person(requestOwners.qa, roles.qa), comment: 'QA passed. Ready for business UAT.' });
    }
    if (reached >= 6) {
        steps.push({ action: 'approved', status: 'ready_for_release', actor: person(request.requester, roles.requester), comment: 'UAT passed.' });
    }
    if (reached >= 7) {
        steps.push({ action: 'released', status: 'released', actor: techHead, comment: 'Deployed to production.' });
    }
    if (reached >= 8) {
        steps.push({ action: 'status_changed', status: 'closed', actor: person(requestOwners.qa, roles.qa), comment: 'Verified in production.' });
    }

    const dates = spreadDates(request.createdAt, request.updatedAt, steps.length);
    return steps.map((step, index) => ({ ...step, id: `${request.id}-${index}`, createdAt: dates[index] })).reverse();
}

function deriveDetails(request: Request): RequestDetails {
    const approvingHod = getApprovingHod(request);
    const isDefect = request.type === 'defect';

    const attachments: RequestAttachment[] = isDefect
        ? [
              { id: `${request.id}-a1`, name: 'error-screenshot.png', size: 482_000, mimeType: 'image/png', category: 'evidence', url: null },
              { id: `${request.id}-a2`, name: 'screen-recording.mp4', size: 18_400_000, mimeType: 'video/mp4', category: 'evidence', url: null },
          ]
        : [
              {
                  id: `${request.id}-a1`,
                  name: 'current-process.xlsx',
                  size: 96_000,
                  mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                  category: 'supporting',
                  url: null,
              },
          ];

    return {
        ...request,
        otherModule: request.gearModule === 'other' ? 'Legacy reporting' : null,
        relatedRecordId: isDefect ? 'SO-001245' : null,
        approvingHod,
        defect: isDefect
            ? {
                  affectedScreen: `${request.department} > ${request.title}`,
                  stepsToReproduce: '1. Open the affected screen\n2. Fill in the required fields\n3. Click Confirm\n4. Observe the result',
                  actualResult: 'The screen keeps loading and the record is not saved.',
                  expectedResult: 'The record is saved and a confirmation number is shown.',
                  issueFrequency: 'every_time',
                  affectedUsers: 'my_team',
                  workaroundAvailable: 'yes',
                  workaroundDescription: 'Re-entering the record from the desktop app works, but takes extra time.',
                  deviceBrowser: 'chrome',
                  additionalNotes: '',
              }
            : null,
        enhancement: isDefect
            ? null
            : {
                  currentProcess: 'The team exports data to Excel and updates each record manually, one at a time.',
                  requestedFunctionality: `Add "${request.title}" directly in Gear so it can be done in bulk.`,
                  expectedBusinessOutcome: 'Save around 2 hours per day for the team and reduce manual errors.',
                  affectedDepartments: ['operations', 'commercial'],
                  preferredDeliveryDate: dayjs(request.createdAt).add(45, 'day').toISOString(),
                  businessDeadlineReason: 'Needed before the next quarterly price review.',
                  additionalDetails: '',
              },
        attachments,
        // Request 125 was assessed already, so it shows up in the prioritization queue.
        workflowData:
            request.id === '125'
                ? {
                      assessment: {
                          feasibility: 'feasible',
                          technicalImpact: 'Touches the sales order list and the approval service. No data migration needed.',
                          estimatedEffort: 8,
                          effortUnit: 'days',
                          assessmentNotes: 'Reuses the existing bulk action pattern.',
                      },
                  }
                : {},
        decisionHistory: buildDecisionHistory(request, approvingHod),
        release:
            request.status === 'closed' || request.status === 'released'
                ? { version: 'v2.14.0', releaseDate: request.updatedAt, notes: 'Released to all users.' }
                : request.status === 'pending_uat' || request.status === 'ready_for_release'
                  ? { version: 'v2.15.0', releaseDate: dayjs(request.updatedAt).add(7, 'day').toISOString(), notes: 'Planned release after UAT sign-off.' }
                  : null,
    };
}

function toListItem(details: RequestDetails): Request {
    const { id, trackingId, title, type, gearModule, businessImpact, department, status, requester, currentOwner, createdAt, updatedAt } = details;
    return { id, trackingId, title, type, gearModule, businessImpact, department, status, requester, currentOwner, createdAt, updatedAt };
}

export function getMockRequestDetails(id: string): RequestDetails | null {
    const saved = savedDetails.get(id);
    if (saved) return saved;
    const request = mockRequests.find((item) => item.id === id);
    return request ? deriveDetails(request) : null;
}

export function saveMockRequestDetails(details: RequestDetails): void {
    savedDetails.set(details.id, details);
    const index = mockRequests.findIndex((item) => item.id === details.id);
    if (index >= 0) mockRequests[index] = toListItem(details);
    else mockRequests.push(toListItem(details));
}

export function getNextMockRequestId(): string {
    return String(Math.max(...mockRequests.map((request) => Number(request.id))) + 1);
}

export function toAttachments(files: File[] | undefined, category: RequestAttachment['category'], idPrefix: string): RequestAttachment[] {
    return (files ?? []).map((file, index) => ({
        id: `${idPrefix}-${category}-${index}`,
        name: file.name,
        size: file.size,
        mimeType: file.type,
        category,
        url: URL.createObjectURL(file),
    }));
}

/** Applies the submitted form fields to an existing (or empty) details record. */
export function applyRequestBody(details: RequestDetails, payload: UpdateRequestRequestBody, idPrefix: string): RequestDetails {
    const type = payload.requestType ?? details.type;
    const isDefect = type === 'defect';

    return {
        ...details,
        type,
        title: payload.title ?? details.title,
        gearModule: payload.gearModule ?? details.gearModule,
        businessImpact: payload.businessImpact ?? details.businessImpact,
        otherModule: payload.otherModule ?? null,
        relatedRecordId: payload.relatedRecordId ?? null,
        updatedAt: new Date().toISOString(),
        defect: isDefect
            ? {
                  affectedScreen: payload.affectedScreen ?? '',
                  stepsToReproduce: payload.stepsToReproduce ?? '',
                  actualResult: payload.actualResult ?? '',
                  expectedResult: payload.expectedResult ?? '',
                  issueFrequency: payload.issueFrequency,
                  affectedUsers: payload.affectedUsers,
                  workaroundAvailable: payload.workaroundAvailable,
                  workaroundDescription: payload.workaroundDescription ?? '',
                  deviceBrowser: payload.deviceBrowser,
                  additionalNotes: payload.additionalNotes ?? '',
              }
            : null,
        enhancement: isDefect
            ? null
            : {
                  currentProcess: payload.currentProcess ?? '',
                  requestedFunctionality: payload.requestedFunctionality ?? '',
                  expectedBusinessOutcome: payload.expectedBusinessOutcome ?? '',
                  affectedDepartments: payload.affectedDepartments ?? [],
                  preferredDeliveryDate: payload.preferredDeliveryDate ? payload.preferredDeliveryDate.toISOString() : null,
                  businessDeadlineReason: payload.businessDeadlineReason ?? '',
                  additionalDetails: payload.additionalDetails ?? '',
              },
        attachments: [
            ...details.attachments.filter((attachment) => (isDefect ? attachment.category === 'evidence' : attachment.category === 'supporting')),
            ...toAttachments(isDefect ? payload.evidence : payload.supportingMaterial, isDefect ? 'evidence' : 'supporting', idPrefix),
        ],
    };
}

export function buildSubmittedDecision(details: RequestDetails): RequestDecision[] {
    const now = new Date().toISOString();
    const submitted: RequestDecision = {
        id: `${details.id}-submitted-${now}`,
        action: 'submitted',
        status: details.status,
        actor: person(details.requester, roles.requester),
        comment: null,
        createdAt: now,
    };
    if (!isExpedited(details)) return [submitted];

    return [
        {
            id: `${details.id}-expedited-${now}`,
            action: 'expedited',
            status: 'pending_tech_review',
            actor: person({ id: 'system', name: 'Denamo Radar' }, roles.system),
            comment: `Critical defect routed straight to Technology triage. ${details.approvingHod.name} was notified.`,
            createdAt: now,
        },
        submitted,
    ];
}

export const mockRoles = roles;
export { person as toDecisionActor };
