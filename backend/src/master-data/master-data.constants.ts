import {
  AffectedDepartmentOption,
  BusinessImpact,
  ReasonType,
  TechnicalSeverity,
} from '@prisma/client';

// ------------------------------------------------------------
// MARK: Reason Types & Owners
// ------------------------------------------------------------
export const REASON_TYPE_METADATA = [
  {
    value: ReasonType.HOD_REJECTION,
    label: 'HOD Rejection',
    owner: 'HOD',
  },
  {
    value: ReasonType.FEATURE_DECLINE,
    label: 'Feature Decline',
    owner: 'Product',
  },
  {
    value: ReasonType.DEFECT_DECLINE,
    label: 'Defect Decline',
    owner: 'QA',
  },
] as const;

// ------------------------------------------------------------
// MARK: Business Impact Options
// ------------------------------------------------------------
export const BUSINESS_IMPACT_OPTIONS = [
  {
    value: BusinessImpact.CRITICAL,
    label: 'Critical — operations blocked.',
    sortOrder: 1,
  },
  {
    value: BusinessImpact.HIGH,
    label: 'High — major disruption.',
    sortOrder: 2,
  },
  {
    value: BusinessImpact.MEDIUM,
    label: 'Medium — partial impact/workaround.',
    sortOrder: 3,
  },
  {
    value: BusinessImpact.LOW,
    label: 'Low — minor issue/improvement',
    sortOrder: 4,
  },
] as const;

// ------------------------------------------------------------
// MARK: Technical Severity Options
// ------------------------------------------------------------
export const TECHNICAL_SEVERITY_OPTIONS = [
  { value: TechnicalSeverity.CRITICAL, label: 'Critical', sortOrder: 1 },
  { value: TechnicalSeverity.HIGH, label: 'High', sortOrder: 2 },
  { value: TechnicalSeverity.MEDIUM, label: 'Medium', sortOrder: 3 },
  { value: TechnicalSeverity.LOW, label: 'Low', sortOrder: 4 },
] as const;

// ------------------------------------------------------------
// MARK: Affected Department Options
// ------------------------------------------------------------
// Provisional mapping to the six registered departments; to be confirmed with Business.
export const AFFECTED_DEPARTMENT_OPTIONS = [
  {
    value: AffectedDepartmentOption.OPERATIONS,
    label: 'Operations',
    isOther: false,
    mappedDepartments: ['Operations - Fulfilment'],
    sortOrder: 1,
  },
  {
    value: AffectedDepartmentOption.COMMERCIAL,
    label: 'Commercial',
    isOther: false,
    mappedDepartments: ['Commercial - Sales', 'Commercial - Procurement'],
    sortOrder: 2,
  },
  {
    value: AffectedDepartmentOption.LOGISTICS,
    label: 'Logistics',
    isOther: false,
    mappedDepartments: ['Operations - Logistics'],
    sortOrder: 3,
  },
  {
    value: AffectedDepartmentOption.FINANCE,
    label: 'Finance',
    isOther: false,
    mappedDepartments: ['Finance'],
    sortOrder: 4,
  },
  {
    value: AffectedDepartmentOption.OTHER,
    label: 'Other',
    isOther: true,
    mappedDepartments: ['Master Data Management'],
    sortOrder: 5,
  },
] as const;
