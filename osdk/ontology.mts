import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-tatara under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRunRequest = defineObject({
  apiName: "RunRequest",
  displayName: "Run Request",
  pluralDisplayName: "Run Requests",
  description: "A request to execute a CI/CD pipeline job, identified by a canonical hash and dispatched to multiple runners.",
  primaryKeyPropertyApiName: "runRequestId",
  titlePropertyApiName: "runRequestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runRequestId: str(),
    pipelineEdnPath: str(),
    canonicalHash: str(),
    requestedAt: ts(),
    runnerCount: int(),
    quorumThreshold: int(),
    coordinatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerdict = defineObject({
  apiName: "Verdict",
  displayName: "Verdict",
  pluralDisplayName: "Verdicts",
  description: "A signed verdict produced by a runner after pipeline execution, contributing to the quorum decision.",
  primaryKeyPropertyApiName: "verdictId",
  titlePropertyApiName: "verdictId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verdictId: str(),
    runRequestId: str(),
    runnerDid: str(),
    outcome: str(),
    signedAt: ts(),
    signatureValid: bool(),
    runnerId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRunner = defineObject({
  apiName: "Runner",
  displayName: "Runner",
  pluralDisplayName: "Runners",
  description: "A T2 runner (Linux VM or device) that fetches snapshots, executes pipelines, and submits verdicts.",
  primaryKeyPropertyApiName: "runnerId",
  titlePropertyApiName: "runnerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runnerId: str(),
    runnerDid: str(),
    runnerType: str(),
    lastHeartbeat: ts(),
    isOnline: bool(),
    leaseExpiry: ts(),
    providerId: str(),
    leaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoordinator = defineObject({
  apiName: "Coordinator",
  displayName: "Coordinator",
  pluralDisplayName: "Coordinators",
  description: "The broker service that manages outbox, CAS, HTTP API, and dispatches run requests to runners.",
  primaryKeyPropertyApiName: "coordinatorId",
  titlePropertyApiName: "coordinatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    coordinatorId: str(),
    endpointUrl: str(),
    casVersion: int(),
    outboxDepth: int(),
    startedAt: ts(),
    isHealthy: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvider = defineObject({
  apiName: "Provider",
  displayName: "Provider",
  pluralDisplayName: "Providers",
  description: "A pluggable provider implementation (e.g., Murakumo or Awai Device) that supplies runner capabilities and artifacts.",
  primaryKeyPropertyApiName: "providerId",
  titlePropertyApiName: "providerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    providerId: str(),
    providerName: str(),
    providerVersion: str(),
    isActive: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLease = defineObject({
  apiName: "Lease",
  displayName: "Lease",
  pluralDisplayName: "Leases",
  description: "A time-bounded lease granting a runner exclusive access to execute a specific run request.",
  primaryKeyPropertyApiName: "leaseId",
  titlePropertyApiName: "leaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    leaseId: str(),
    runRequestId: str(),
    runnerId: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    isRenewable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRunRequestHasVerdict = defineLink({
  apiName: "runRequestHasVerdict",
  one: {
    object: objRunRequest,
    metadata: {
      apiName: "verdicts",
      displayName: "verdicts",
      pluralDisplayName: "verdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVerdict,
    metadata: {
      apiName: "runRequest",
      displayName: "runRequest",
      pluralDisplayName: "runRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runRequestId",
});

export const linkRunnerExecutedVerdict = defineLink({
  apiName: "runnerExecutedVerdict",
  one: {
    object: objRunner,
    metadata: {
      apiName: "verdicts",
      displayName: "verdicts",
      pluralDisplayName: "verdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVerdict,
    metadata: {
      apiName: "runner",
      displayName: "runner",
      pluralDisplayName: "runner",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runnerId",
});

export const linkCoordinatorDispatchesRunRequest = defineLink({
  apiName: "coordinatorDispatchesRunRequest",
  one: {
    object: objCoordinator,
    metadata: {
      apiName: "runRequests",
      displayName: "runRequests",
      pluralDisplayName: "runRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRunRequest,
    metadata: {
      apiName: "coordinator",
      displayName: "coordinator",
      pluralDisplayName: "coordinator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "coordinatorId",
});

export const linkProviderSuppliesRunner = defineLink({
  apiName: "providerSuppliesRunner",
  one: {
    object: objProvider,
    metadata: {
      apiName: "runners",
      displayName: "runners",
      pluralDisplayName: "runners",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRunner,
    metadata: {
      apiName: "provider",
      displayName: "provider",
      pluralDisplayName: "provider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "providerId",
});

export const linkLeaseGrantsRunnerAccess = defineLink({
  apiName: "leaseGrantsRunnerAccess",
  one: {
    object: objLease,
    metadata: {
      apiName: "runners",
      displayName: "runners",
      pluralDisplayName: "runners",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRunner,
    metadata: {
      apiName: "lease",
      displayName: "lease",
      pluralDisplayName: "lease",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "leaseId",
});

export const actionDispatchRunRequest = defineCreateObjectAction({
  objectType: objRunRequest,
  apiName: "dispatch-run-request",
  displayName: "Dispatch Run Request",
  description: "Dispatch a run request to available runners via the coordinator, assigning leases and incrementing CAS version.",
  status: "active",
  parameterConfiguration: {
    runRequestId: reqStr(),
    pipelineEdnPath: reqStr(),
    canonicalHash: reqStr(),
    requestedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitVerdict = defineCreateObjectAction({
  objectType: objVerdict,
  apiName: "submit-verdict",
  displayName: "Submit Verdict",
  description: "Accept a signed verdict from a runner, validate the signature, and check quorum threshold for finalization.",
  status: "active",
  parameterConfiguration: {
    verdictId: reqStr(),
    runRequestId: reqStr(),
    runnerDid: reqStr(),
    outcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewLease = defineCreateObjectAction({
  objectType: objLease,
  apiName: "renew-lease",
  displayName: "Renew Lease",
  description: "Extend the expiry timestamp of an active lease held by a runner, subject to CAS version check.",
  status: "active",
  parameterConfiguration: {
    leaseId: reqStr(),
    runRequestId: reqStr(),
    runnerId: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterProvider = defineCreateObjectAction({
  objectType: objProvider,
  apiName: "register-provider",
  displayName: "Register Provider",
  description: "Register a new provider (Murakumo or Awai Device) into the coordinator's provider registry.",
  status: "active",
  parameterConfiguration: {
    providerId: reqStr(),
    providerName: reqStr(),
    providerVersion: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeRunnerLease = defineCreateObjectAction({
  objectType: objLease,
  apiName: "revoke-runner-lease",
  displayName: "Revoke Runner Lease",
  description: "Revoke an active lease from a runner, typically due to heartbeat timeout or manual intervention.",
  status: "active",
  parameterConfiguration: {
    leaseId: reqStr(),
    runRequestId: reqStr(),
    runnerId: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
