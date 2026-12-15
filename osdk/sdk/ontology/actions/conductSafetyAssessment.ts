import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductSafetyAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentId: {
      displayName: 'AssessmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assessmentTimestamp: {
      displayName: 'AssessmentTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    complianceScore: {
      displayName: 'ComplianceScore';
      multiplicity: false;
      nullable: true;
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flammabilityTestResult: {
      displayName: 'FlammabilityTestResult';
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
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    safetyScreeningPassed: {
      displayName: 'SafetyScreeningPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Create or update a regulatory safety assessment for a repair item, recording flammability test results and compliance score.
   */
  export interface Params {
    readonly assessmentId: ActionParam.PrimitiveType<'string'>;

    readonly assessmentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly complianceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flammabilityTestResult: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly safetyScreeningPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a regulatory safety assessment for a repair item, recording flammability test results and compliance score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductSafetyAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductSafetyAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a regulatory safety assessment for a repair item, recording flammability test results and compliance score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assessmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessmentTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} [complianceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flammabilityTestResult
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"boolean">} [safetyScreeningPassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductSafetyAssessment extends ActionDefinition<conductSafetyAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductSafetyAssessment';
    description: 'Create or update a regulatory safety assessment for a repair item, recording flammability test results and compliance score.';
    displayName: 'Conduct Safety Assessment';
    modifiedEntities: {
      SafetyAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: conductSafetyAssessment.ParamsDefinition;
    rid: 'ri.action.conduct-safety-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-safety-assessment';

    signatures: conductSafetyAssessment.Signatures;
  };
  apiName: 'conductSafetyAssessment';
  type: 'action';
  unsanitizedApiName: 'conduct-safety-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductSafetyAssessment: conductSafetyAssessment = {
  apiName: 'conductSafetyAssessment',
  type: 'action',
  unsanitizedApiName: 'conduct-safety-assessment',
  osdkMetadata: $osdkMetadata,
};
