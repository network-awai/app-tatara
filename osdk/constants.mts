export const REPO_FULL_NAME = "network-awai/app-tatara" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-tatara-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.tataradistributedci" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppTatara" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tatara Distributed CI/CD Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Tatara distributed CI/CD system where multiple runners execute the same job and a signed verdict quorum determines results, coordinated via a broker with CAS, outbox, and capability-b" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tatara-distributed-ci-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RunRequest": "runRequestId",
  "Verdict": "verdictId",
  "Runner": "runnerId",
  "Coordinator": "coordinatorId",
  "Provider": "providerId",
  "Lease": "leaseId"
} as const;
export const ACTION_BINDINGS = {
  "dispatch-run-request": {
    "objectType": "RunRequest",
    "primaryKey": "runRequestId"
  },
  "submit-verdict": {
    "objectType": "Verdict",
    "primaryKey": "verdictId"
  },
  "renew-lease": {
    "objectType": "Lease",
    "primaryKey": "leaseId"
  },
  "register-provider": {
    "objectType": "Provider",
    "primaryKey": "providerId"
  },
  "revoke-runner-lease": {
    "objectType": "Lease",
    "primaryKey": "leaseId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
