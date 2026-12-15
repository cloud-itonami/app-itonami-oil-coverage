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
  description: "Common governed interface for cloud-itonami/app-itonami-oil-coverage under ADR-2608130100 and ADR-0093.",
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

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "A JSON-LD descriptor declaring what the oil-coverage actor names, requires, and pipelines it owns.",
  primaryKeyPropertyApiName: "manifestId",
  titlePropertyApiName: "manifestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    manifestId: str(),
    actorName: str(),
    didValue: str(),
    pipelineCount: int(),
    snapshotTimestamp: ts(),
    isExecutable: bool(),
    runbookId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPetroleumSegment = defineObject({
  apiName: "PetroleumSegment",
  displayName: "Petroleum Segment",
  pluralDisplayName: "Petroleum Segments",
  description: "One of the six oil supply-chain segments (upstream, midstream, refining, trading, shipping, distribution) measured by the meta actor.",
  primaryKeyPropertyApiName: "segmentId",
  titlePropertyApiName: "segmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    segmentId: str(),
    segmentName: str(),
    coverageRatio: dbl(),
    lastMeasuredAt: ts(),
    isCovered: bool(),
    manifestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttestationRecord = defineObject({
  apiName: "AttestationRecord",
  displayName: "Attestation Record",
  pluralDisplayName: "Attestation Records",
  description: "A single attestation artifact required by the deny-by-default gate; all seven must be present before any effect is emitted.",
  primaryKeyPropertyApiName: "attestationId",
  titlePropertyApiName: "attestationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attestationId: str(),
    issuerDid: str(),
    issuedAt: ts(),
    isValid: bool(),
    scopeSegment: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageSnapshot = defineObject({
  apiName: "CoverageSnapshot",
  displayName: "Coverage Snapshot",
  pluralDisplayName: "Coverage Snapshots",
  description: "A point-in-time measurement of which segments are covered in the graph, computed every 6 hours.",
  primaryKeyPropertyApiName: "snapshotId",
  titlePropertyApiName: "snapshotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    snapshotId: str(),
    capturedAt: ts(),
    totalSegments: int(),
    coveredCount: int(),
    overallCoverage: dbl(),
    cellPlanOutput: str(),
    segmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGateDecision = defineObject({
  apiName: "GateDecision",
  displayName: "Gate Decision",
  pluralDisplayName: "Gate Decisions",
  description: "The outcome of the murakumo.kotoba deny-by-default evaluation: allow or deny based on attestation completeness.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    evaluatedAt: ts(),
    attestationsPresent: int(),
    isAllowed: bool(),
    denyReason: str(),
    snapshotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorRunbook = defineObject({
  apiName: "OperatorRunbook",
  displayName: "Operator Runbook",
  pluralDisplayName: "Operator Runbooks",
  description: "An operator-facing document (e.g. docs/operator-quickstart.md) describing how to inspect and validate the descriptor without executing it.",
  primaryKeyPropertyApiName: "runbookId",
  titlePropertyApiName: "runbookId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runbookId: str(),
    title: str(),
    filePath: str(),
    lastUpdated: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSegmentHasCoverageSnapshot = defineLink({
  apiName: "segmentHasCoverageSnapshot",
  one: {
    object: objPetroleumSegment,
    metadata: {
      apiName: "coverageSnapshots",
      displayName: "coverageSnapshots",
      pluralDisplayName: "coverageSnapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoverageSnapshot,
    metadata: {
      apiName: "measuredSegment",
      displayName: "measuredSegment",
      pluralDisplayName: "measuredSegment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "segmentId",
});

export const linkSnapshotTriggersGateDecision = defineLink({
  apiName: "snapshotTriggersGateDecision",
  one: {
    object: objCoverageSnapshot,
    metadata: {
      apiName: "gateDecisions",
      displayName: "gateDecisions",
      pluralDisplayName: "gateDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGateDecision,
    metadata: {
      apiName: "triggeringSnapshot",
      displayName: "triggeringSnapshot",
      pluralDisplayName: "triggeringSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "snapshotId",
});

export const linkGateDecisionRequiresAttestation = defineLink({
  apiName: "gateDecisionRequiresAttestation",
  one: {
    object: objGateDecision,
    metadata: {
      apiName: "requiredAttestations",
      displayName: "requiredAttestations",
      pluralDisplayName: "requiredAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttestationRecord,
    metadata: {
      apiName: "satisfiesDecision",
      displayName: "satisfiesDecision",
      pluralDisplayName: "satisfiesDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkActorManifestDeclaresSegment = defineLink({
  apiName: "actorManifestDeclaresSegment",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "declaredSegments",
      displayName: "declaredSegments",
      pluralDisplayName: "declaredSegments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPetroleumSegment,
    metadata: {
      apiName: "declaringManifest",
      displayName: "declaringManifest",
      pluralDisplayName: "declaringManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const linkRunbookGuidesActorManifest = defineLink({
  apiName: "runbookGuidesActorManifest",
  one: {
    object: objOperatorRunbook,
    metadata: {
      apiName: "guidedManifests",
      displayName: "guidedManifests",
      pluralDisplayName: "guidedManifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifest,
    metadata: {
      apiName: "guidingRunbook",
      displayName: "guidingRunbook",
      pluralDisplayName: "guidingRunbook",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runbookId",
});

export const actionMeasureSegmentCoverage = defineCreateObjectAction({
  objectType: objPetroleumSegment,
  apiName: "measure-segment-coverage",
  displayName: "Measure Segment Coverage",
  description: "Recompute the coverageRatio and isCovered flag for a given petroleum segment based on graph presence.",
  status: "active",
  parameterConfiguration: {
    segmentId: reqStr(),
    segmentName: reqStr(),
    coverageRatio: reqDbl(),
    lastMeasuredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateDenyByDefaultGate = defineCreateObjectAction({
  objectType: objGateDecision,
  apiName: "evaluate-deny-by-default-gate",
  displayName: "Evaluate Deny-by-Default Gate",
  description: "Run the murakumo.kotoba gate logic: count valid attestations and produce an allow/deny decision.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    evaluatedAt: reqTs(),
    attestationsPresent: reqInt(),
    isAllowed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureCoverageSnapshot = defineCreateObjectAction({
  objectType: objCoverageSnapshot,
  apiName: "capture-coverage-snapshot",
  displayName: "Capture Coverage Snapshot",
  description: "Record a new point-in-time snapshot of all six segments' coverage status.",
  status: "active",
  parameterConfiguration: {
    snapshotId: reqStr(),
    capturedAt: reqTs(),
    totalSegments: reqInt(),
    coveredCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateAttestationRecord = defineCreateObjectAction({
  objectType: objAttestationRecord,
  apiName: "validate-attestation-record",
  displayName: "Validate Attestation Record",
  description: "Verify signature, schema, and scope of a single attestation; update isValid accordingly.",
  status: "active",
  parameterConfiguration: {
    attestationId: reqStr(),
    issuerDid: reqStr(),
    issuedAt: reqTs(),
    isValid: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishOperatorRunbook = defineCreateObjectAction({
  objectType: objOperatorRunbook,
  apiName: "publish-operator-runbook",
  displayName: "Publish Operator Runbook",
  description: "Register or update an operator-facing runbook document and mark it as verified.",
  status: "active",
  parameterConfiguration: {
    runbookId: reqStr(),
    title: reqStr(),
    filePath: reqStr(),
    lastUpdated: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
