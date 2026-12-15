import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Verdict } from './Verdict.js';
import type { Provider } from './Provider.js';
import type { Lease } from './Lease.js';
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

export namespace Runner {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isOnline'
    | 'lastHeartbeat'
    | 'leaseExpiry'
    | 'leaseId'
    | 'providerId'
    | 'runnerDid'
    | 'runnerId'
    | 'runnerType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly lease: $SingleLinkAccessor<Lease>;
    readonly provider: $SingleLinkAccessor<Provider>;
    readonly verdicts: Verdict.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'IsOnline'
     */
    readonly isOnline: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastHeartbeat'
     */
    readonly lastHeartbeat: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LeaseExpiry'
     */
    readonly leaseExpiry: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LeaseId'
     */
    readonly leaseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProviderId'
     */
    readonly providerId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunnerDid'
     */
    readonly runnerDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunnerId'
     */
    readonly runnerId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RunnerType'
     */
    readonly runnerType: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Runner, Runner.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Runner.Props = keyof Runner.Props,
  > = $Osdk.Instance<Runner, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Runner.Props = keyof Runner.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Runner extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Runner';
  primaryKeyApiName: 'runnerId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Runner.ObjectSet;
    props: Runner.Props;
    linksType: Runner.Links;
    strictProps: Runner.StrictProps;
    requiredProps: 'runnerId';
    apiName: 'Runner';
    description: 'A T2 runner (Linux VM or device) that fetches snapshots, executes pipelines, and submits verdicts.';
    displayName: 'Runner';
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
      lease: $ObjectMetadata.Link<Lease, false>;
      provider: $ObjectMetadata.Link<Provider, false>;
      verdicts: $ObjectMetadata.Link<Verdict, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'runnerId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'IsOnline'
       */
      isOnline: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastHeartbeat'
       */
      lastHeartbeat: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LeaseExpiry'
       */
      leaseExpiry: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LeaseId'
       */
      leaseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProviderId'
       */
      providerId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunnerDid'
       */
      runnerDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunnerId'
       */
      runnerId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunnerType'
       */
      runnerType: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.Runner';
    status: 'ACTIVE';
    titleProperty: 'runnerId';
    type: 'object';
    visibility: undefined;
  };
}

export const Runner = {
  type: 'object',
  apiName: 'Runner',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'runnerId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Runner',
  },
} satisfies Runner & { internalDoNotUseMetadata: { rid: string } } as Runner;
