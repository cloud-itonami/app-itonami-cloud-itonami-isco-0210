import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-0210 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTrainingSchedule = defineObject({
  apiName: "TrainingSchedule",
  displayName: "Training Schedule",
  pluralDisplayName: "Training Schedules",
  description: "A scheduled training event or course enrollment managed by the NCO administrative assistant actor.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    courseName: str(),
    scheduledDate: ts(),
    durationMinutes: int(),
    enrollmentCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReadinessReport = defineObject({
  apiName: "ReadinessReport",
  displayName: "Readiness Report",
  pluralDisplayName: "Readiness Reports",
  description: "An administrative readiness status log entry capturing unit or individual readiness metrics.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    reportingPeriod: str(),
    overallReadinessScore: dbl(),
    personnelAvailable: int(),
    submittedAt: ts(),
    isApproved: bool(),
    scheduleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorrespondenceRecord = defineObject({
  apiName: "CorrespondenceRecord",
  displayName: "Correspondence Record",
  pluralDisplayName: "Correspondence Records",
  description: "An administrative correspondence document drafted, filed, and tracked by the NCO admin advisor actor.",
  primaryKeyPropertyApiName: "correspondenceId",
  titlePropertyApiName: "correspondenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    correspondenceId: str(),
    subjectLine: str(),
    recipientOffice: str(),
    draftedAt: ts(),
    filedAt: ts(),
    isArchived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLeaveRequest = defineObject({
  apiName: "LeaveRequest",
  displayName: "Leave Request",
  pluralDisplayName: "Leave Requests",
  description: "An administrative leave request intake record processed through the governor-gated actor pipeline.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    requesterId: str(),
    startDate: ts(),
    endDate: ts(),
    totalDays: int(),
    governorDecision: str(),
    policyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable record in the audit ledger capturing every actor state transition and decision.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actorId: str(),
    graphState: str(),
    recordedAt: ts(),
    payloadHash: str(),
    isImmutable: bool(),
    correspondenceId: str(),
    reportId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A policy rule enforced by the NCO Admin Governor to gate actor decisions and approvals.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyName: str(),
    appliesToState: str(),
    decisionThreshold: dbl(),
    isActive: bool(),
    lastModifiedAt: ts(),
    requestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTrainingScheduleHasReadinessImpact = defineLink({
  apiName: "trainingScheduleHasReadinessImpact",
  one: {
    object: objTrainingSchedule,
    metadata: {
      apiName: "readinessReports",
      displayName: "readinessReports",
      pluralDisplayName: "readinessReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReadinessReport,
    metadata: {
      apiName: "trainingSchedule",
      displayName: "trainingSchedule",
      pluralDisplayName: "trainingSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scheduleId",
});

export const linkCorrespondenceRecordFiledUnder = defineLink({
  apiName: "correspondenceRecordFiledUnder",
  one: {
    object: objCorrespondenceRecord,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "correspondenceRecord",
      displayName: "correspondenceRecord",
      pluralDisplayName: "correspondenceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "correspondenceId",
});

export const linkLeaveRequestGovernedBy = defineLink({
  apiName: "leaveRequestGovernedBy",
  one: {
    object: objLeaveRequest,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "leaveRequest",
      displayName: "leaveRequest",
      pluralDisplayName: "leaveRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkReadinessReportAuditedBy = defineLink({
  apiName: "readinessReportAuditedBy",
  one: {
    object: objReadinessReport,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "readinessReport",
      displayName: "readinessReport",
      pluralDisplayName: "readinessReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reportId",
});

export const linkGovernorPolicyEnforcedOn = defineLink({
  apiName: "governorPolicyEnforcedOn",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "enforcedRequests",
      displayName: "enforcedRequests",
      pluralDisplayName: "enforcedRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLeaveRequest,
    metadata: {
      apiName: "governorPolicy",
      displayName: "governorPolicy",
      pluralDisplayName: "governorPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const actionSubmitTrainingEnrollment = defineCreateObjectAction({
  objectType: objTrainingSchedule,
  apiName: "submit-training-enrollment",
  displayName: "Submit Training Enrollment",
  description: "Creates or updates a training schedule entry and triggers the intake-to-advise actor pipeline for enrollment processing.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    courseName: reqStr(),
    scheduledDate: reqTs(),
    durationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileReadinessReport = defineCreateObjectAction({
  objectType: objReadinessReport,
  apiName: "file-readiness-report",
  displayName: "File Readiness Report",
  description: "Submits a new administrative readiness report to the governor for approval gating and audit ledger recording.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    reportingPeriod: reqStr(),
    overallReadinessScore: reqDbl(),
    personnelAvailable: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftCorrespondence = defineCreateObjectAction({
  objectType: objCorrespondenceRecord,
  apiName: "draft-correspondence",
  displayName: "Draft Correspondence",
  description: "Initiates a new administrative correspondence draft through the advisor actor and logs the creation to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    correspondenceId: reqStr(),
    subjectLine: reqStr(),
    recipientOffice: reqStr(),
    draftedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIntakeLeaveRequest = defineCreateObjectAction({
  objectType: objLeaveRequest,
  apiName: "intake-leave-request",
  displayName: "Intake Leave Request",
  description: "Accepts a new leave request into the governor-gated pipeline for policy evaluation and decision routing.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    requesterId: reqStr(),
    startDate: reqTs(),
    endDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-entry",
  displayName: "Seal Audit Entry",
  description: "Marks an audit ledger entry as immutable after the actor pipeline has completed its decision cycle.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    actorId: reqStr(),
    graphState: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "update-governor-policy",
  displayName: "Update Governor Policy",
  description: "Modifies an existing governor policy rule including its decision threshold or active state.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    policyName: reqStr(),
    appliesToState: reqStr(),
    decisionThreshold: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
