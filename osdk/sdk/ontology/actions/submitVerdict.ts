import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitVerdict {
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
    outcome: {
      displayName: 'Outcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runnerDid: {
      displayName: 'RunnerDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runnerId: {
      displayName: 'RunnerId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runRequestId: {
      displayName: 'RunRequestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signatureValid: {
      displayName: 'SignatureValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    signedAt: {
      displayName: 'SignedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    verdictId: {
      displayName: 'VerdictId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Accept a signed verdict from a runner, validate the signature, and check quorum threshold for finalization.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly outcome: ActionParam.PrimitiveType<'string'>;

    readonly runnerDid: ActionParam.PrimitiveType<'string'>;

    readonly runnerId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runRequestId: ActionParam.PrimitiveType<'string'>;

    readonly signatureValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly signedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verdictId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Accept a signed verdict from a runner, validate the signature, and check quorum threshold for finalization.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitVerdict.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitVerdict.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Accept a signed verdict from a runner, validate the signature, and check quorum threshold for finalization.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} outcome
 * @param {ActionParam.PrimitiveType<"string">} runnerDid
 * @param {ActionParam.PrimitiveType<"string">} [runnerId]
 * @param {ActionParam.PrimitiveType<"string">} runRequestId
 * @param {ActionParam.PrimitiveType<"boolean">} [signatureValid]
 * @param {ActionParam.PrimitiveType<"timestamp">} [signedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verdictId
 */
export interface submitVerdict extends ActionDefinition<submitVerdict.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitVerdict';
    description: 'Accept a signed verdict from a runner, validate the signature, and check quorum threshold for finalization.';
    displayName: 'Submit Verdict';
    modifiedEntities: {
      Verdict: {
        created: true;
        modified: false;
      };
    };
    parameters: submitVerdict.ParamsDefinition;
    rid: 'ri.action.submit-verdict';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-verdict';

    signatures: submitVerdict.Signatures;
  };
  apiName: 'submitVerdict';
  type: 'action';
  unsanitizedApiName: 'submit-verdict';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitVerdict: submitVerdict = {
  apiName: 'submitVerdict',
  type: 'action',
  unsanitizedApiName: 'submit-verdict',
  osdkMetadata: $osdkMetadata,
};
