import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordItemReturn {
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
    finalSafetyCheckPassed: {
      displayName: 'FinalSafetyCheckPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    flammabilityComplianceConfirmed: {
      displayName: 'FlammabilityComplianceConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    returnCondition: {
      displayName: 'ReturnCondition';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    returnId: {
      displayName: 'ReturnId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    returnTimestamp: {
      displayName: 'ReturnTimestamp';
      multiplicity: false;
      nullable: false;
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
   * Log the return of a repaired item to its owner, confirming final safety and flammability compliance.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finalSafetyCheckPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly flammabilityComplianceConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly returnCondition: ActionParam.PrimitiveType<'string'>;

    readonly returnId: ActionParam.PrimitiveType<'string'>;

    readonly returnTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log the return of a repaired item to its owner, confirming final safety and flammability compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordItemReturn.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordItemReturn.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log the return of a repaired item to its owner, confirming final safety and flammability compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [finalSafetyCheckPassed]
 * @param {ActionParam.PrimitiveType<"boolean">} [flammabilityComplianceConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} returnCondition
 * @param {ActionParam.PrimitiveType<"string">} returnId
 * @param {ActionParam.PrimitiveType<"timestamp">} returnTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordItemReturn extends ActionDefinition<recordItemReturn.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordItemReturn';
    description: 'Log the return of a repaired item to its owner, confirming final safety and flammability compliance.';
    displayName: 'Record Item Return';
    modifiedEntities: {
      ReturnRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordItemReturn.ParamsDefinition;
    rid: 'ri.action.record-item-return';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-item-return';

    signatures: recordItemReturn.Signatures;
  };
  apiName: 'recordItemReturn';
  type: 'action';
  unsanitizedApiName: 'record-item-return';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordItemReturn: recordItemReturn = {
  apiName: 'recordItemReturn',
  type: 'action',
  unsanitizedApiName: 'record-item-return',
  osdkMetadata: $osdkMetadata,
};
