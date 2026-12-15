export const REPO_FULL_NAME = "cloud-itonami/app-itonami-oil-coverage" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-oil-coverage-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.oilcoveragemetaactor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOilCoverage" as const;
export const ONTOLOGY_DISPLAY_NAME = "Oil Coverage Meta Actor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the oil-coverage meta actor that measures supply-chain coverage across six petroleum segments and enforces a deny-by-default attestation gate before any effect is emitted." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/oil-coverage-meta-actor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorManifest": "manifestId",
  "PetroleumSegment": "segmentId",
  "AttestationRecord": "attestationId",
  "CoverageSnapshot": "snapshotId",
  "GateDecision": "decisionId",
  "OperatorRunbook": "runbookId"
} as const;
export const ACTION_BINDINGS = {
  "measure-segment-coverage": {
    "objectType": "PetroleumSegment",
    "primaryKey": "segmentId"
  },
  "evaluate-deny-by-default-gate": {
    "objectType": "GateDecision",
    "primaryKey": "decisionId"
  },
  "capture-coverage-snapshot": {
    "objectType": "CoverageSnapshot",
    "primaryKey": "snapshotId"
  },
  "validate-attestation-record": {
    "objectType": "AttestationRecord",
    "primaryKey": "attestationId"
  },
  "publish-operator-runbook": {
    "objectType": "OperatorRunbook",
    "primaryKey": "runbookId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
