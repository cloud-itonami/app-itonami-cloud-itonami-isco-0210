import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileReadinessReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    overallReadinessScore: {
      displayName: 'OverallReadinessScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    personnelAvailable: {
      displayName: 'PersonnelAvailable';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportingPeriod: {
      displayName: 'ReportingPeriod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduleId: {
      displayName: 'ScheduleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Submits a new administrative readiness report to the governor for approval gating and audit ledger recording.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly overallReadinessScore: ActionParam.PrimitiveType<'double'>;

    readonly personnelAvailable: ActionParam.PrimitiveType<'integer'>;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly reportingPeriod: ActionParam.PrimitiveType<'string'>;

    readonly scheduleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a new administrative readiness report to the governor for approval gating and audit ledger recording.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileReadinessReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileReadinessReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a new administrative readiness report to the governor for approval gating and audit ledger recording.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"double">} overallReadinessScore
 * @param {ActionParam.PrimitiveType<"integer">} personnelAvailable
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"string">} reportingPeriod
 * @param {ActionParam.PrimitiveType<"string">} [scheduleId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileReadinessReport extends ActionDefinition<fileReadinessReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileReadinessReport';
    description: 'Submits a new administrative readiness report to the governor for approval gating and audit ledger recording.';
    displayName: 'File Readiness Report';
    modifiedEntities: {
      ReadinessReport: {
        created: true;
        modified: false;
      };
    };
    parameters: fileReadinessReport.ParamsDefinition;
    rid: 'ri.action.file-readiness-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-readiness-report';

    signatures: fileReadinessReport.Signatures;
  };
  apiName: 'fileReadinessReport';
  type: 'action';
  unsanitizedApiName: 'file-readiness-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileReadinessReport: fileReadinessReport = {
  apiName: 'fileReadinessReport',
  type: 'action',
  unsanitizedApiName: 'file-readiness-report',
  osdkMetadata: $osdkMetadata,
};
