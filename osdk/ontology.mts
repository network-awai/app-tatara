import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRunRequest = defineObject({
  apiName: "RunRequest",
  displayName: "Run Request",
  pluralDisplayName: "Run Requests",
  description: "A request to execute a CI/CD pipeline job, dispatched to available runners via the coordinator.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineId: str(),
    commitSha: str(),
    requestedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRunner = defineObject({
  apiName: "Runner",
  displayName: "Runner",
  pluralDisplayName: "Runners",
  description: "A compute node (T2 Linux VM, Tauri device, or Android emulator) that executes pipeline jobs under a valid lease.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runnerDid: str(),
    platform: str(),
    lastHeartbeat: ts(),
    isOnline: bool(),
    capacityScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLease = defineObject({
  apiName: "Lease",
  displayName: "Lease",
  pluralDisplayName: "Leases",
  description: "A time-bounded resource grant allowing a runner to execute a job, renewable and revocable by the coordinator.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    renewedCount: int(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerdict = defineObject({
  apiName: "Verdict",
  displayName: "Verdict",
  pluralDisplayName: "Verdicts",
  description: "A cryptographically signed result from a runner, contributing to the quorum that determines pipeline outcome.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    submittedAt: ts(),
    outcome: str(),
    signature: str(),
    artifactDigest: str(),
    isQuorumReached: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoordinator = defineObject({
  apiName: "Coordinator",
  displayName: "Coordinator",
  pluralDisplayName: "Coordinators",
  description: "The central broker service that dispatches run requests, manages leases, and aggregates verdicts into quorum decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    startedAt: ts(),
    outboxDepth: int(),
    casVersion: int(),
    isHealthy: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvider = defineObject({
  apiName: "Provider",
  displayName: "Provider",
  pluralDisplayName: "Providers",
  description: "A pluggable source provider (e.g., Murakumo, Awai Device) that supplies pipeline definitions and artifacts to the coordinator.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerName: str(),
    registeredAt: ts(),
    isActive: bool(),
    endpointUrl: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRunRequestAssignedToRunner = defineLink({
  apiName: "runRequestAssignedToRunner",
  one: {
    object: objRunRequest,
    metadata: {
      apiName: "assignedRunners",
      displayName: "assignedRunners",
      pluralDisplayName: "assignedRunners",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRunner,
    metadata: {
      apiName: "assignedRequests",
      displayName: "assignedRequests",
      pluralDisplayName: "assignedRequests",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunnerHoldsLease = defineLink({
  apiName: "runnerHoldsLease",
  one: {
    object: objRunner,
    metadata: {
      apiName: "heldLeases",
      displayName: "heldLeases",
      pluralDisplayName: "heldLeases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLease,
    metadata: {
      apiName: "holderRunner",
      displayName: "holderRunner",
      pluralDisplayName: "holderRunner",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunnerSubmittedVerdict = defineLink({
  apiName: "runnerSubmittedVerdict",
  one: {
    object: objRunner,
    metadata: {
      apiName: "submittedVerdicts",
      displayName: "submittedVerdicts",
      pluralDisplayName: "submittedVerdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVerdict,
    metadata: {
      apiName: "submittingRunner",
      displayName: "submittingRunner",
      pluralDisplayName: "submittingRunner",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoordinatorDispatchesRequest = defineLink({
  apiName: "coordinatorDispatchesRequest",
  one: {
    object: objCoordinator,
    metadata: {
      apiName: "dispatchedRequests",
      displayName: "dispatchedRequests",
      pluralDisplayName: "dispatchedRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRunRequest,
    metadata: {
      apiName: "dispatchingCoordinator",
      displayName: "dispatchingCoordinator",
      pluralDisplayName: "dispatchingCoordinator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProviderSuppliesToCoordinator = defineLink({
  apiName: "providerSuppliesToCoordinator",
  one: {
    object: objProvider,
    metadata: {
      apiName: "suppliedProviders",
      displayName: "suppliedProviders",
      pluralDisplayName: "suppliedProviders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoordinator,
    metadata: {
      apiName: "receivingCoordinator",
      displayName: "receivingCoordinator",
      pluralDisplayName: "receivingCoordinator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "distributedCiTataraToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "distributedCiTataraGovernedRecords",
      displayName: "distributedCiTataraGovernedRecords",
      pluralDisplayName: "distributedCiTataraGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRunRequest,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "distributedCiTataraToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "distributedCiTataraDomainItems",
      displayName: "distributedCiTataraDomainItems",
      pluralDisplayName: "distributedCiTataraDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRunRequest,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionDispatchRunRequest = defineCreateObjectAction({
  objectType: objRunRequest,
  apiName: "dispatch-run-request",
  displayName: "Dispatch Run Request",
  description: "Dispatch a new run request to the coordinator for scheduling across available runners.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineId: reqStr(),
    commitSha: reqStr(),
    requestedAt: reqTs(),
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
  description: "Register a new source provider with the coordinator, enabling pipeline and artifact ingestion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerName: reqStr(),
    registeredAt: reqTs(),
    isActive: reqBool(),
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
  description: "Extend the expiration time of an active lease held by a runner.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    issuedAt: reqTs(),
    expiresAt: reqTs(),
    renewedCount: reqInt(),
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
  description: "Immediately revoke an active lease, terminating the runner's execution grant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    issuedAt: reqTs(),
    expiresAt: reqTs(),
    renewedCount: reqInt(),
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
  description: "Submit a cryptographically signed verdict from a runner for a completed pipeline execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    submittedAt: reqTs(),
    outcome: reqStr(),
    signature: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
