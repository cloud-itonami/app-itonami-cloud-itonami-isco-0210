export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-0210" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-021-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ncoadminisco0210" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco0210" as const;
export const ONTOLOGY_DISPLAY_NAME = "NCO Administrative Support Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for non-commissioned officer administrative back-office operations including training coordination, readiness reporting, correspondence filing, and leave request management und" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/nco-admin-isco-0210-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TrainingSchedule": "scheduleId",
  "ReadinessReport": "reportId",
  "CorrespondenceRecord": "correspondenceId",
  "LeaveRequest": "requestId",
  "AuditLedgerEntry": "ledgerEntryId",
  "GovernorPolicy": "policyId"
} as const;
export const ACTION_BINDINGS = {
  "submit-training-enrollment": {
    "objectType": "TrainingSchedule",
    "primaryKey": "scheduleId"
  },
  "file-readiness-report": {
    "objectType": "ReadinessReport",
    "primaryKey": "reportId"
  },
  "draft-correspondence": {
    "objectType": "CorrespondenceRecord",
    "primaryKey": "correspondenceId"
  },
  "intake-leave-request": {
    "objectType": "LeaveRequest",
    "primaryKey": "requestId"
  },
  "seal-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "update-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "policyId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
