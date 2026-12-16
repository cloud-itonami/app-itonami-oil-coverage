export const REPO_FULL_NAME = "cloud-itonami/app-itonami-oil-coverage" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-oil-coverage-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.oilcoveragemetaactor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOilCoverage" as const;
export const ONTOLOGY_DISPLAY_NAME = "Oil Coverage Meta-Actor Ontology" as const;
export const ONTOLOGY_SUMMARY = "A governance ontology for the oil-coverage meta-actor that measures petroleum supply-chain segment coverage across countries and segments without executing any pipeline writes." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "oilCoverageMetaActorToRepositoryAnchor",
    "fromObject": "ActorManifest",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "oilCoverageMetaActorToCanonicalParent",
    "fromObject": "ActorManifest",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/oil-coverage-meta-actor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorManifest": "entityId",
  "AttestationRecord": "entityId",
  "CoverageSnapshot": "entityId",
  "GateDecision": "entityId",
  "OperatorRunbook": "entityId",
  "PetroleumSegment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "capture-coverage-snapshot": {
    "objectType": "CoverageSnapshot",
    "primaryKey": "entityId"
  },
  "evaluate-deny-by-default-gate": {
    "objectType": "GateDecision",
    "primaryKey": "entityId"
  },
  "measure-segment-coverage": {
    "objectType": "PetroleumSegment",
    "primaryKey": "entityId"
  },
  "publish-operator-runbook": {
    "objectType": "OperatorRunbook",
    "primaryKey": "entityId"
  },
  "validate-attestation-record": {
    "objectType": "AttestationRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
