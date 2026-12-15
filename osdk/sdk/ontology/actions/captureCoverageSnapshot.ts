import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureCoverageSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cellPlanOutput: {
      displayName: 'CellPlanOutput';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    coveredCount: {
      displayName: 'CoveredCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    overallCoverage: {
      displayName: 'OverallCoverage';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    segmentId: {
      displayName: 'SegmentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    snapshotId: {
      displayName: 'SnapshotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalSegments: {
      displayName: 'TotalSegments';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record a new point-in-time snapshot of all six segments' coverage status.
   */
  export interface Params {
    readonly capturedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cellPlanOutput?: ActionParam.PrimitiveType<'string'> | null;

    readonly coveredCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly overallCoverage?: ActionParam.PrimitiveType<'double'> | null;

    readonly segmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly snapshotId: ActionParam.PrimitiveType<'string'>;

    readonly totalSegments: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new point-in-time snapshot of all six segments' coverage status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureCoverageSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureCoverageSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new point-in-time snapshot of all six segments' coverage status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} capturedAt
 * @param {ActionParam.PrimitiveType<"string">} [cellPlanOutput]
 * @param {ActionParam.PrimitiveType<"integer">} coveredCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [overallCoverage]
 * @param {ActionParam.PrimitiveType<"string">} [segmentId]
 * @param {ActionParam.PrimitiveType<"string">} snapshotId
 * @param {ActionParam.PrimitiveType<"integer">} totalSegments
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureCoverageSnapshot extends ActionDefinition<captureCoverageSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureCoverageSnapshot';
    description: "Record a new point-in-time snapshot of all six segments' coverage status.";
    displayName: 'Capture Coverage Snapshot';
    modifiedEntities: {
      CoverageSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: captureCoverageSnapshot.ParamsDefinition;
    rid: 'ri.action.capture-coverage-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-coverage-snapshot';

    signatures: captureCoverageSnapshot.Signatures;
  };
  apiName: 'captureCoverageSnapshot';
  type: 'action';
  unsanitizedApiName: 'capture-coverage-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureCoverageSnapshot: captureCoverageSnapshot = {
  apiName: 'captureCoverageSnapshot',
  type: 'action',
  unsanitizedApiName: 'capture-coverage-snapshot',
  osdkMetadata: $osdkMetadata,
};
