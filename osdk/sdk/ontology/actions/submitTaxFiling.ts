import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitTaxFiling {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filingType: {
      displayName: 'FilingType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fiscalPeriod: {
      displayName: 'FiscalPeriod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submissionDate: {
      displayName: 'SubmissionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    taxableAmount: {
      displayName: 'TaxableAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    taxDue: {
      displayName: 'TaxDue';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Submit a tax filing derived from the trial balance, recording the submission timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingType: ActionParam.PrimitiveType<'string'>;

    readonly fiscalPeriod: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly submissionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly taxableAmount: ActionParam.PrimitiveType<'double'>;

    readonly taxDue?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a tax filing derived from the trial balance, recording the submission timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitTaxFiling.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitTaxFiling.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a tax filing derived from the trial balance, recording the submission timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} filingType
 * @param {ActionParam.PrimitiveType<"string">} fiscalPeriod
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [submissionDate]
 * @param {ActionParam.PrimitiveType<"double">} taxableAmount
 * @param {ActionParam.PrimitiveType<"double">} [taxDue]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitTaxFiling extends ActionDefinition<submitTaxFiling.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitTaxFiling';
    description: 'Submit a tax filing derived from the trial balance, recording the submission timestamp.';
    displayName: '税務申告提出';
    modifiedEntities: {
      TaxFiling: {
        created: true;
        modified: false;
      };
    };
    parameters: submitTaxFiling.ParamsDefinition;
    rid: 'ri.action.submit-tax-filing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-tax-filing';

    signatures: submitTaxFiling.Signatures;
  };
  apiName: 'submitTaxFiling';
  type: 'action';
  unsanitizedApiName: 'submit-tax-filing';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitTaxFiling: submitTaxFiling = {
  apiName: 'submitTaxFiling',
  type: 'action',
  unsanitizedApiName: 'submit-tax-filing',
  osdkMetadata: $osdkMetadata,
};
