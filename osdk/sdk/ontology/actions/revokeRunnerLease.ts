import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeRunnerLease {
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
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRenewable: {
      displayName: 'IsRenewable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    leaseId: {
      displayName: 'LeaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runnerId: {
      displayName: 'RunnerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runRequestId: {
      displayName: 'RunRequestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Revoke an active lease from a runner, typically due to heartbeat timeout or manual intervention.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRenewable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly leaseId: ActionParam.PrimitiveType<'string'>;

    readonly runnerId: ActionParam.PrimitiveType<'string'>;

    readonly runRequestId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revoke an active lease from a runner, typically due to heartbeat timeout or manual intervention.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeRunnerLease.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeRunnerLease.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revoke an active lease from a runner, typically due to heartbeat timeout or manual intervention.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiresAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRenewable]
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedAt
 * @param {ActionParam.PrimitiveType<"string">} leaseId
 * @param {ActionParam.PrimitiveType<"string">} runnerId
 * @param {ActionParam.PrimitiveType<"string">} runRequestId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeRunnerLease extends ActionDefinition<revokeRunnerLease.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeRunnerLease';
    description: 'Revoke an active lease from a runner, typically due to heartbeat timeout or manual intervention.';
    displayName: 'Revoke Runner Lease';
    modifiedEntities: {
      Lease: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeRunnerLease.ParamsDefinition;
    rid: 'ri.action.revoke-runner-lease';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-runner-lease';

    signatures: revokeRunnerLease.Signatures;
  };
  apiName: 'revokeRunnerLease';
  type: 'action';
  unsanitizedApiName: 'revoke-runner-lease';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeRunnerLease: revokeRunnerLease = {
  apiName: 'revokeRunnerLease',
  type: 'action',
  unsanitizedApiName: 'revoke-runner-lease',
  osdkMetadata: $osdkMetadata,
};
