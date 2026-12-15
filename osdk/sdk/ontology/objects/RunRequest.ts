import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Verdict } from './Verdict.js';
import type { Coordinator } from './Coordinator.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RunRequest {
  export type PropertyKeys =
    | 'canonicalHash'
    | 'coordinatorId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'pipelineEdnPath'
    | 'quorumThreshold'
    | 'requestedAt'
    | 'runnerCount'
    | 'runRequestId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coordinator: $SingleLinkAccessor<Coordinator>;
    readonly verdicts: Verdict.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalHash'
     */
    readonly canonicalHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CoordinatorId'
     */
    readonly coordinatorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PipelineEdnPath'
     */
    readonly pipelineEdnPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuorumThreshold'
     */
    readonly quorumThreshold: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestedAt'
     */
    readonly requestedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunnerCount'
     */
    readonly runnerCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunRequestId'
     */
    readonly runRequestId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RunRequest, RunRequest.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RunRequest.Props = keyof RunRequest.Props,
  > = $Osdk.Instance<RunRequest, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RunRequest.Props = keyof RunRequest.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RunRequest extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RunRequest';
  primaryKeyApiName: 'runRequestId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RunRequest.ObjectSet;
    props: RunRequest.Props;
    linksType: RunRequest.Links;
    strictProps: RunRequest.StrictProps;
    requiredProps: 'runRequestId';
    apiName: 'RunRequest';
    description: 'A request to execute a CI/CD pipeline job, identified by a canonical hash and dispatched to multiple runners.';
    displayName: 'Run Request';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      coordinator: $ObjectMetadata.Link<Coordinator, false>;
      verdicts: $ObjectMetadata.Link<Verdict, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'runRequestId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalHash'
       */
      canonicalHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CoordinatorId'
       */
      coordinatorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PipelineEdnPath'
       */
      pipelineEdnPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuorumThreshold'
       */
      quorumThreshold: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestedAt'
       */
      requestedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunnerCount'
       */
      runnerCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunRequestId'
       */
      runRequestId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RunRequest';
    status: 'ACTIVE';
    titleProperty: 'runRequestId';
    type: 'object';
    visibility: undefined;
  };
}

export const RunRequest = {
  type: 'object',
  apiName: 'RunRequest',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'runRequestId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RunRequest',
  },
} satisfies RunRequest & { internalDoNotUseMetadata: { rid: string } } as RunRequest;
