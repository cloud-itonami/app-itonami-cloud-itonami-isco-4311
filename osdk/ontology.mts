import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objJournalEntry = defineObject({
  apiName: "JournalEntry",
  displayName: "仕訳伝票",
  pluralDisplayName: "仕訳伝票s",
  description: "A double-entry journal entry draft or posted record, requiring debit-credit balance and a registered source document.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryNumber: str(),
    postingDate: ts(),
    debitTotal: dbl(),
    creditTotal: dbl(),
    status: str(),
    isBalanced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceDocument = defineObject({
  apiName: "SourceDocument",
  displayName: "原始伝票",
  pluralDisplayName: "原始伝票s",
  description: "A registered source document (invoice, receipt, bank statement) that must be cited by any journal entry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentId: str(),
    documentType: str(),
    issueDate: ts(),
    totalAmount: dbl(),
    isRegistered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerAccount = defineObject({
  apiName: "LedgerAccount",
  displayName: "勘定科目",
  pluralDisplayName: "勘定科目s",
  description: "A chart-of-accounts ledger account used for posting journal entries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    accountCode: str(),
    accountName: str(),
    accountType: str(),
    openingBalance: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxFiling = defineObject({
  apiName: "TaxFiling",
  displayName: "税務申告",
  pluralDisplayName: "税務申告s",
  description: "A tax filing record (houjinzei, shohizei, or shinkoku) derived from ledger postings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filingType: str(),
    fiscalPeriod: str(),
    taxableAmount: dbl(),
    taxDue: dbl(),
    submissionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrialBalance = defineObject({
  apiName: "TrialBalance",
  displayName: "試算表",
  pluralDisplayName: "試算表s",
  description: "A trial balance snapshot aggregating all ledger account balances for a given period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    asOfDate: ts(),
    totalDebits: dbl(),
    totalCredits: dbl(),
    isBalanced: bool(),
    accountCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBookkeepingAdvisor = defineObject({
  apiName: "BookkeepingAdvisor",
  displayName: "帳簿相談役",
  pluralDisplayName: "帳簿相談役s",
  description: "The cognitive advisor actor that reviews journal entry drafts and recommends approval or escalation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    advisorId: str(),
    confidenceScore: dbl(),
    recommendation: str(),
    lastRunAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkJournalEntryCitesSourceDocument = defineLink({
  apiName: "journalEntryCitesSourceDocument",
  one: {
    object: objJournalEntry,
    metadata: {
      apiName: "citedJournalEntries",
      displayName: "citedJournalEntries",
      pluralDisplayName: "citedJournalEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceDocument,
    metadata: {
      apiName: "sourceDocuments",
      displayName: "sourceDocuments",
      pluralDisplayName: "sourceDocuments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJournalEntryPostsToLedgerAccount = defineLink({
  apiName: "journalEntryPostsToLedgerAccount",
  one: {
    object: objJournalEntry,
    metadata: {
      apiName: "postingJournalEntries",
      displayName: "postingJournalEntries",
      pluralDisplayName: "postingJournalEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLedgerAccount,
    metadata: {
      apiName: "ledgerAccounts",
      displayName: "ledgerAccounts",
      pluralDisplayName: "ledgerAccounts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerAccountFeedsTrialBalance = defineLink({
  apiName: "ledgerAccountFeedsTrialBalance",
  one: {
    object: objLedgerAccount,
    metadata: {
      apiName: "sourceLedgerAccounts",
      displayName: "sourceLedgerAccounts",
      pluralDisplayName: "sourceLedgerAccounts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrialBalance,
    metadata: {
      apiName: "trialBalances",
      displayName: "trialBalances",
      pluralDisplayName: "trialBalances",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTrialBalanceDrivesTaxFiling = defineLink({
  apiName: "trialBalanceDrivesTaxFiling",
  one: {
    object: objTrialBalance,
    metadata: {
      apiName: "sourceTrialBalances",
      displayName: "sourceTrialBalances",
      pluralDisplayName: "sourceTrialBalances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxFiling,
    metadata: {
      apiName: "taxFilings",
      displayName: "taxFilings",
      pluralDisplayName: "taxFilings",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBookkeepingAdvisorReviewsJournalEntry = defineLink({
  apiName: "bookkeepingAdvisorReviewsJournalEntry",
  one: {
    object: objBookkeepingAdvisor,
    metadata: {
      apiName: "reviewedJournalEntries",
      displayName: "reviewedJournalEntries",
      pluralDisplayName: "reviewedJournalEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJournalEntry,
    metadata: {
      apiName: "bookkeepingAdvisors",
      displayName: "bookkeepingAdvisors",
      pluralDisplayName: "bookkeepingAdvisors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterSourceDocument = defineCreateObjectAction({
  objectType: objSourceDocument,
  apiName: "register-source-document",
  displayName: "原始伝票登録",
  description: "Register a new source document and mark it as verified for citation by journal entries.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentId: reqStr(),
    documentType: reqStr(),
    issueDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftJournalEntry = defineCreateObjectAction({
  objectType: objJournalEntry,
  apiName: "draft-journal-entry",
  displayName: "仕訳伝票起票",
  description: "Create a new journal entry draft requiring a valid source document citation and balanced debit-credit totals.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryNumber: reqStr(),
    postingDate: reqTs(),
    debitTotal: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveJournalEntry = defineCreateObjectAction({
  objectType: objJournalEntry,
  apiName: "approve-journal-entry",
  displayName: "仕訳伝票承認",
  description: "Approve a pending journal entry after advisor review, enforcing the double-entry balance invariant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryNumber: reqStr(),
    postingDate: reqTs(),
    debitTotal: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeTrialBalance = defineCreateObjectAction({
  objectType: objTrialBalance,
  apiName: "compute-trial-balance",
  displayName: "試算表生成",
  description: "Generate a trial balance snapshot from all active ledger accounts for the specified period.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    asOfDate: reqTs(),
    totalDebits: reqDbl(),
    totalCredits: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitTaxFiling = defineCreateObjectAction({
  objectType: objTaxFiling,
  apiName: "submit-tax-filing",
  displayName: "税務申告提出",
  description: "Submit a tax filing derived from the trial balance, recording the submission timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filingType: reqStr(),
    fiscalPeriod: reqStr(),
    taxableAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateJournalEntry = defineCreateObjectAction({
  objectType: objJournalEntry,
  apiName: "escalate-journal-entry",
  displayName: "仕訳伝票エスカレーション",
  description: "Hold a journal entry for human review when the advisor confidence is below threshold or invariants are violated.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryNumber: reqStr(),
    postingDate: reqTs(),
    debitTotal: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
