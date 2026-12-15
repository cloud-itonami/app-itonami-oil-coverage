import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CoverageSnapshot } from './CoverageSnapshot.js';
import type { ActorManifest } from './ActorManifest.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PetroleumSegment {
  export type PropertyKeys =
    | 'coverageRatio'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCovered'
    | 'lastMeasuredAt'
    | 'manifestId'
    | 'segmentId'
    | 'segmentName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coverageSnapshots: CoverageSnapshot.ObjectSet;
    readonly declaringManifest: $SingleLinkAccessor<ActorManifest>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CoverageRatio'
     */
    readonly coverageRatio: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCovered'
     */
    readonly isCovered: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastMeasuredAt'
     */
    readonly lastMeasuredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManifestId'
     */
    readonly manifestId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SegmentId'
     */
    readonly segmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SegmentName'
     */
    readonly segmentName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PetroleumSegment, PetroleumSegment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PetroleumSegment.Props = keyof PetroleumSegment.Props,
  > = $Osdk.Instance<PetroleumSegment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PetroleumSegment.Props = keyof PetroleumSegment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PetroleumSegment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PetroleumSegment';
  primaryKeyApiName: 'segmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PetroleumSegment.ObjectSet;
    props: PetroleumSegment.Props;
    linksType: PetroleumSegment.Links;
    strictProps: PetroleumSegment.StrictProps;
    requiredProps: 'segmentId';
    apiName: 'PetroleumSegment';
    description: 'One of the six oil supply-chain segments (upstream, midstream, refining, trading, shipping, distribution) measured by the meta actor.';
    displayName: 'Petroleum Segment';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      coverageSnapshots: $ObjectMetadata.Link<CoverageSnapshot, true>;
      declaringManifest: $ObjectMetadata.Link<ActorManifest, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'segmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CoverageRatio'
       */
      coverageRatio: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCovered'
       */
      isCovered: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastMeasuredAt'
       */
      lastMeasuredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManifestId'
       */
      manifestId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SegmentId'
       */
      segmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SegmentName'
       */
      segmentName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PetroleumSegment';
    status: 'ACTIVE';
    titleProperty: 'segmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const PetroleumSegment = {
  type: 'object',
  apiName: 'PetroleumSegment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'segmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PetroleumSegment',
  },
} satisfies PetroleumSegment & { internalDoNotUseMetadata: { rid: string } } as PetroleumSegment;
