import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace measureSegmentCoverage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    coverageRatio: {
      displayName: 'CoverageRatio';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isCovered: {
      displayName: 'IsCovered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastMeasuredAt: {
      displayName: 'LastMeasuredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    manifestId: {
      displayName: 'ManifestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    segmentId: {
      displayName: 'SegmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    segmentName: {
      displayName: 'SegmentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Recompute the coverageRatio and isCovered flag for a given petroleum segment based on graph presence.
   */
  export interface Params {
    readonly coverageRatio: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCovered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastMeasuredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly manifestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly segmentId: ActionParam.PrimitiveType<'string'>;

    readonly segmentName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recompute the coverageRatio and isCovered flag for a given petroleum segment based on graph presence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: measureSegmentCoverage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<measureSegmentCoverage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recompute the coverageRatio and isCovered flag for a given petroleum segment based on graph presence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} coverageRatio
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCovered]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastMeasuredAt
 * @param {ActionParam.PrimitiveType<"string">} [manifestId]
 * @param {ActionParam.PrimitiveType<"string">} segmentId
 * @param {ActionParam.PrimitiveType<"string">} segmentName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface measureSegmentCoverage extends ActionDefinition<measureSegmentCoverage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'measureSegmentCoverage';
    description: 'Recompute the coverageRatio and isCovered flag for a given petroleum segment based on graph presence.';
    displayName: 'Measure Segment Coverage';
    modifiedEntities: {
      PetroleumSegment: {
        created: true;
        modified: false;
      };
    };
    parameters: measureSegmentCoverage.ParamsDefinition;
    rid: 'ri.action.measure-segment-coverage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'measure-segment-coverage';

    signatures: measureSegmentCoverage.Signatures;
  };
  apiName: 'measureSegmentCoverage';
  type: 'action';
  unsanitizedApiName: 'measure-segment-coverage';
  osdkMetadata: typeof $osdkMetadata;
}

export const measureSegmentCoverage: measureSegmentCoverage = {
  apiName: 'measureSegmentCoverage',
  type: 'action',
  unsanitizedApiName: 'measure-segment-coverage',
  osdkMetadata: $osdkMetadata,
};
