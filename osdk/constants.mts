export const REPO_FULL_NAME = "network-awai/app-tatara" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-tatara-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.distributedcitatara" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppTatara" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tatara Distributed CI/CD Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a distributed CI/CD system where multiple runners execute the same job and a signed verdict quorum determines results, coordinated by a broker with lease-based resource management." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "distributedCiTataraToRepositoryAnchor",
    "fromObject": "RunRequest",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "distributedCiTataraToCanonicalParent",
    "fromObject": "RunRequest",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 15 as const;
export const SDK_PACKAGE_NAME = "@itonami/distributed-ci-tatara-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RunRequest": "entityId",
  "Runner": "entityId",
  "Lease": "entityId",
  "Verdict": "entityId",
  "Coordinator": "entityId",
  "Provider": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "dispatch-run-request": {
    "objectType": "RunRequest",
    "primaryKey": "entityId"
  },
  "register-provider": {
    "objectType": "Provider",
    "primaryKey": "entityId"
  },
  "renew-lease": {
    "objectType": "Lease",
    "primaryKey": "entityId"
  },
  "revoke-runner-lease": {
    "objectType": "Lease",
    "primaryKey": "entityId"
  },
  "submit-verdict": {
    "objectType": "Verdict",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
