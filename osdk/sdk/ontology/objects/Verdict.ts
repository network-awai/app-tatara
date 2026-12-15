import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RunRequest } from './RunRequest.js';
import type { Runner } from './Runner.js';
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

export namespace Verdict {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'outcome'
    | 'runnerDid'
    | 'runnerId'
    | 'runRequestId'
    | 'signatureValid'
    | 'signedAt'
    | 'updatedAt'
    | 'validationDigest'
    | 'verdictId';

  export interface Links {
    readonly runner: $SingleLinkAccessor<Runner>;
    readonly runRequest: $SingleLinkAccessor<RunRequest>;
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
     *   display name: 'Outcome'
     */
    readonly outcome: $PropType['string'] | undefined;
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
    readonly runnerId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunRequestId'
     */
    readonly runRequestId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignatureValid'
     */
    readonly signatureValid: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignedAt'
     */
    readonly signedAt: $PropType['timestamp'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VerdictId'
     */
    readonly verdictId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Verdict, Verdict.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Verdict.Props = keyof Verdict.Props,
  > = $Osdk.Instance<Verdict, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Verdict.Props = keyof Verdict.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Verdict extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Verdict';
  primaryKeyApiName: 'verdictId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Verdict.ObjectSet;
    props: Verdict.Props;
    linksType: Verdict.Links;
    strictProps: Verdict.StrictProps;
    requiredProps: 'verdictId';
    apiName: 'Verdict';
    description: 'A signed verdict produced by a runner after pipeline execution, contributing to the quorum decision.';
    displayName: 'Verdict';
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
      runner: $ObjectMetadata.Link<Runner, false>;
      runRequest: $ObjectMetadata.Link<RunRequest, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'verdictId';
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
       *   display name: 'Outcome'
       */
      outcome: $PropertyDef<'string', 'nullable', 'single'>;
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
      runnerId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunRequestId'
       */
      runRequestId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignatureValid'
       */
      signatureValid: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignedAt'
       */
      signedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VerdictId'
       */
      verdictId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.Verdict';
    status: 'ACTIVE';
    titleProperty: 'verdictId';
    type: 'object';
    visibility: undefined;
  };
}

export const Verdict = {
  type: 'object',
  apiName: 'Verdict',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'verdictId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Verdict',
  },
} satisfies Verdict & { internalDoNotUseMetadata: { rid: string } } as Verdict;
