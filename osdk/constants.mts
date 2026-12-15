export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4311" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-431-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitybookkeepingservice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4311" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Bookkeeping Service" as const;
export const ONTOLOGY_SUMMARY = "ISCO-08 4311 (Accounting and Bookkeeping Clerks) ontology governing journal entries, source documents, tax filings, and ledger postings with double-entry balance and source-document-basis invariants." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-bookkeeping-service-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "JournalEntry": "entityId",
  "SourceDocument": "entityId",
  "LedgerAccount": "entityId",
  "TaxFiling": "entityId",
  "TrialBalance": "entityId",
  "BookkeepingAdvisor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-source-document": {
    "objectType": "SourceDocument",
    "primaryKey": "entityId"
  },
  "draft-journal-entry": {
    "objectType": "JournalEntry",
    "primaryKey": "entityId"
  },
  "approve-journal-entry": {
    "objectType": "JournalEntry",
    "primaryKey": "entityId"
  },
  "compute-trial-balance": {
    "objectType": "TrialBalance",
    "primaryKey": "entityId"
  },
  "submit-tax-filing": {
    "objectType": "TaxFiling",
    "primaryKey": "entityId"
  },
  "escalate-journal-entry": {
    "objectType": "JournalEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
