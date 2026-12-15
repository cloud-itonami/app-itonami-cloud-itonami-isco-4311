import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeTrialBalance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accountCount: {
      displayName: 'AccountCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    asOfDate: {
      displayName: 'AsOfDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isBalanced: {
      displayName: 'IsBalanced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    totalCredits: {
      displayName: 'TotalCredits';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    totalDebits: {
      displayName: 'TotalDebits';
      multiplicity: false;
      nullable: false;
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
   * Generate a trial balance snapshot from all active ledger accounts for the specified period.
   */
  export interface Params {
    readonly accountCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly asOfDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBalanced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly totalCredits: ActionParam.PrimitiveType<'double'>;

    readonly totalDebits: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate a trial balance snapshot from all active ledger accounts for the specified period.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeTrialBalance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeTrialBalance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate a trial balance snapshot from all active ledger accounts for the specified period.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [accountCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} asOfDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBalanced]
 * @param {ActionParam.PrimitiveType<"double">} totalCredits
 * @param {ActionParam.PrimitiveType<"double">} totalDebits
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeTrialBalance extends ActionDefinition<computeTrialBalance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeTrialBalance';
    description: 'Generate a trial balance snapshot from all active ledger accounts for the specified period.';
    displayName: '試算表生成';
    modifiedEntities: {
      TrialBalance: {
        created: true;
        modified: false;
      };
    };
    parameters: computeTrialBalance.ParamsDefinition;
    rid: 'ri.action.compute-trial-balance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-trial-balance';

    signatures: computeTrialBalance.Signatures;
  };
  apiName: 'computeTrialBalance';
  type: 'action';
  unsanitizedApiName: 'compute-trial-balance';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeTrialBalance: computeTrialBalance = {
  apiName: 'computeTrialBalance',
  type: 'action',
  unsanitizedApiName: 'compute-trial-balance',
  osdkMetadata: $osdkMetadata,
};
