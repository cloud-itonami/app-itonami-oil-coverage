<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-oil-coverage — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-oil-coverage-v1`
- **Display Name**: Oil Coverage Meta-Actor Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `oilCoverageMetaActorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `oilCoverageMetaActorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorManifest` (PK: `entityId`) — A descriptor declaring what an actor names, what it requires, and which pipelines it claims to own.
- `AttestationRecord` (PK: `entityId`) — A signed attestation from a governance authority confirming an actor's compliance posture.
- `CoverageSnapshot` (PK: `entityId`) — A point-in-time measurement of which country-segment pairs are represented in the coverage graph.
- `GateDecision` (PK: `entityId`) — A deny-by-default gate decision record indicating whether effects are permitted to proceed.
- `OperatorRunbook` (PK: `entityId`) — An operator-facing procedural document describing how to inspect and validate coverage snapshots.
- `PetroleumSegment` (PK: `entityId`) — A reference record for one of the six petroleum supply-chain segments measured by the meta-actor.
