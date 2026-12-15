import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchRunRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalHash: {
      displayName: 'CanonicalHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    coordinatorId: {
      displayName: 'CoordinatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    pipelineEdnPath: {
      displayName: 'PipelineEdnPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quorumThreshold: {
      displayName: 'QuorumThreshold';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    requestedAt: {
      displayName: 'RequestedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    runnerCount: {
      displayName: 'RunnerCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Dispatch a run request to available runners via the coordinator, assigning leases and incrementing CAS version.
   */
  export interface Params {
    readonly canonicalHash: ActionParam.PrimitiveType<'string'>;

    readonly coordinatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly pipelineEdnPath: ActionParam.PrimitiveType<'string'>;

    readonly quorumThreshold?: ActionParam.PrimitiveType<'integer'> | null;

    readonly requestedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly runnerCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly runRequestId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatch a run request to available runners via the coordinator, assigning leases and incrementing CAS version.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchRunRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchRunRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatch a run request to available runners via the coordinator, assigning leases and incrementing CAS version.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} canonicalHash
 * @param {ActionParam.PrimitiveType<"string">} [coordinatorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} pipelineEdnPath
 * @param {ActionParam.PrimitiveType<"integer">} [quorumThreshold]
 * @param {ActionParam.PrimitiveType<"timestamp">} requestedAt
 * @param {ActionParam.PrimitiveType<"integer">} [runnerCount]
 * @param {ActionParam.PrimitiveType<"string">} runRequestId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchRunRequest extends ActionDefinition<dispatchRunRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchRunRequest';
    description: 'Dispatch a run request to available runners via the coordinator, assigning leases and incrementing CAS version.';
    displayName: 'Dispatch Run Request';
    modifiedEntities: {
      RunRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchRunRequest.ParamsDefinition;
    rid: 'ri.action.dispatch-run-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-run-request';

    signatures: dispatchRunRequest.Signatures;
  };
  apiName: 'dispatchRunRequest';
  type: 'action';
  unsanitizedApiName: 'dispatch-run-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchRunRequest: dispatchRunRequest = {
  apiName: 'dispatchRunRequest',
  type: 'action',
  unsanitizedApiName: 'dispatch-run-request',
  osdkMetadata: $osdkMetadata,
};
