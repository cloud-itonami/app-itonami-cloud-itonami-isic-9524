import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignRepairWorkOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualHours: {
      displayName: 'ActualHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    assignedOperatorId: {
      displayName: 'AssignedOperatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    estimatedHours: {
      displayName: 'EstimatedHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    repairPhase: {
      displayName: 'RepairPhase';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    startedTimestamp: {
      displayName: 'StartedTimestamp';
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
    workOrderId: {
      displayName: 'WorkOrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a new work order and assign it to a certified operator for a specific repair item.
   */
  export interface Params {
    readonly actualHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly assignedOperatorId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedHours: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly repairPhase?: ActionParam.PrimitiveType<'string'> | null;

    readonly startedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workOrderId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new work order and assign it to a certified operator for a specific repair item.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignRepairWorkOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignRepairWorkOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new work order and assign it to a certified operator for a specific repair item.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [actualHours]
 * @param {ActionParam.PrimitiveType<"string">} assignedOperatorId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedHours
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [repairPhase]
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workOrderId
 */
export interface assignRepairWorkOrder extends ActionDefinition<assignRepairWorkOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignRepairWorkOrder';
    description: 'Create a new work order and assign it to a certified operator for a specific repair item.';
    displayName: 'Assign Repair Work Order';
    modifiedEntities: {
      RepairWorkOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: assignRepairWorkOrder.ParamsDefinition;
    rid: 'ri.action.assign-repair-work-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-repair-work-order';

    signatures: assignRepairWorkOrder.Signatures;
  };
  apiName: 'assignRepairWorkOrder';
  type: 'action';
  unsanitizedApiName: 'assign-repair-work-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignRepairWorkOrder: assignRepairWorkOrder = {
  apiName: 'assignRepairWorkOrder',
  type: 'action',
  unsanitizedApiName: 'assign-repair-work-order',
  osdkMetadata: $osdkMetadata,
};
