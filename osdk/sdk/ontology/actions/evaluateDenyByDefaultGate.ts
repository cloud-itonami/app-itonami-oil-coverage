import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateDenyByDefaultGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationsPresent: {
      displayName: 'AttestationsPresent';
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
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    denyReason: {
      displayName: 'DenyReason';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    evaluatedAt: {
      displayName: 'EvaluatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isAllowed: {
      displayName: 'IsAllowed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    snapshotId: {
      displayName: 'SnapshotId';
      multiplicity: false;
      nullable: true;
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
   * Run the murakumo.kotoba gate logic: count valid attestations and produce an allow/deny decision.
   */
  export interface Params {
    readonly attestationsPresent: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId: ActionParam.PrimitiveType<'string'>;

    readonly denyReason?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evaluatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAllowed: ActionParam.PrimitiveType<'boolean'>;

    readonly snapshotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the murakumo.kotoba gate logic: count valid attestations and produce an allow/deny decision.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateDenyByDefaultGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateDenyByDefaultGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the murakumo.kotoba gate logic: count valid attestations and produce an allow/deny decision.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} attestationsPresent
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionId
 * @param {ActionParam.PrimitiveType<"string">} [denyReason]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} evaluatedAt
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isAllowed
 * @param {ActionParam.PrimitiveType<"string">} [snapshotId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateDenyByDefaultGate extends ActionDefinition<evaluateDenyByDefaultGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateDenyByDefaultGate';
    description: 'Run the murakumo.kotoba gate logic: count valid attestations and produce an allow/deny decision.';
    displayName: 'Evaluate Deny-by-Default Gate';
    modifiedEntities: {
      GateDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateDenyByDefaultGate.ParamsDefinition;
    rid: 'ri.action.evaluate-deny-by-default-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-deny-by-default-gate';

    signatures: evaluateDenyByDefaultGate.Signatures;
  };
  apiName: 'evaluateDenyByDefaultGate';
  type: 'action';
  unsanitizedApiName: 'evaluate-deny-by-default-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateDenyByDefaultGate: evaluateDenyByDefaultGate = {
  apiName: 'evaluateDenyByDefaultGate',
  type: 'action',
  unsanitizedApiName: 'evaluate-deny-by-default-gate',
  osdkMetadata: $osdkMetadata,
};
