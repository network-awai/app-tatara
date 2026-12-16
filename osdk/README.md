<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-tatara — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-tatara-v1`
- **Display Name**: Tatara Distributed CI/CD Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `distributedCiTataraToRepositoryAnchor` -> `gov.RepositoryAnchor`, `distributedCiTataraToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 15 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `RunRequest` (PK: `entityId`) — A request to execute a CI/CD pipeline job, dispatched to available runners via the coordinator.
- `Runner` (PK: `entityId`) — A compute node (T2 Linux VM, Tauri device, or Android emulator) that executes pipeline jobs under a valid lease.
- `Lease` (PK: `entityId`) — A time-bounded resource grant allowing a runner to execute a job, renewable and revocable by the coordinator.
- `Verdict` (PK: `entityId`) — A cryptographically signed result from a runner, contributing to the quorum that determines pipeline outcome.
- `Coordinator` (PK: `entityId`) — The central broker service that dispatches run requests, manages leases, and aggregates verdicts into quorum decisions.
- `Provider` (PK: `entityId`) — A pluggable source provider (e.g., Murakumo, Awai Device) that supplies pipeline definitions and artifacts to the coordinator.
