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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9524 under ADR-2608130100 and ADR-0093.",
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

export const objRepairItem = defineObject({
  apiName: "RepairItem",
  displayName: "Repair Item",
  pluralDisplayName: "Repair Items",
  description: "A furniture or home furnishing item submitted for repair, tracked from intake through completion and return.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemId: str(),
    itemCategory: str(),
    damageDescription: str(),
    intakeTimestamp: ts(),
    flammabilityClass: str(),
    isReturnable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyAssessment = defineObject({
  apiName: "SafetyAssessment",
  displayName: "Safety Assessment",
  pluralDisplayName: "Safety Assessments",
  description: "Per-jurisdiction consumer-product-safety and flammability-compliance regulatory assessment record for a repair item.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentId: str(),
    jurisdictionCode: str(),
    flammabilityTestResult: str(),
    safetyScreeningPassed: bool(),
    assessmentTimestamp: ts(),
    complianceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairWorkOrder = defineObject({
  apiName: "RepairWorkOrder",
  displayName: "Repair Work Order",
  pluralDisplayName: "Repair Work Orders",
  description: "Work order tracking the execution of repair tasks on a furniture or home furnishing item.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workOrderId: str(),
    assignedOperatorId: str(),
    estimatedHours: dbl(),
    actualHours: dbl(),
    repairPhase: str(),
    startedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorProfile = defineObject({
  apiName: "OperatorProfile",
  displayName: "Operator Profile",
  pluralDisplayName: "Operator Profiles",
  description: "Identity and qualification record for a repair operator authorized to perform ISIC 9524 work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorId: str(),
    operatorName: str(),
    certificationLevel: str(),
    isFlammabilityCertified: bool(),
    registeredTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReturnRecord = defineObject({
  apiName: "ReturnRecord",
  displayName: "Return Record",
  pluralDisplayName: "Return Records",
  description: "Record of item return to the owner after repair completion and final safety screening.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    returnId: str(),
    returnTimestamp: ts(),
    returnCondition: str(),
    finalSafetyCheckPassed: bool(),
    flammabilityComplianceConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryJurisdiction = defineObject({
  apiName: "RegulatoryJurisdiction",
  displayName: "Regulatory Jurisdiction",
  pluralDisplayName: "Regulatory Jurisdictions",
  description: "Definition of a regulatory jurisdiction with its consumer-product-safety and flammability-compliance requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    jurisdictionName: str(),
    flammabilityStandard: str(),
    safetyScreeningRequired: bool(),
    enforcementTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasRepairItem = defineLink({
  apiName: "hasRepairItem",
  one: {
    object: objRepairWorkOrder,
    metadata: {
      apiName: "repairItems",
      displayName: "repairItems",
      pluralDisplayName: "repairItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairItem,
    metadata: {
      apiName: "workOrders",
      displayName: "workOrders",
      pluralDisplayName: "workOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasSafetyAssessment = defineLink({
  apiName: "hasSafetyAssessment",
  one: {
    object: objRepairItem,
    metadata: {
      apiName: "safetyAssessments",
      displayName: "safetyAssessments",
      pluralDisplayName: "safetyAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyAssessment,
    metadata: {
      apiName: "repairItem",
      displayName: "repairItem",
      pluralDisplayName: "repairItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssignedToOperator = defineLink({
  apiName: "assignedToOperator",
  one: {
    object: objRepairWorkOrder,
    metadata: {
      apiName: "workOrders",
      displayName: "workOrders",
      pluralDisplayName: "workOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorProfile,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReturnedAs = defineLink({
  apiName: "returnedAs",
  one: {
    object: objRepairItem,
    metadata: {
      apiName: "returnRecords",
      displayName: "returnRecords",
      pluralDisplayName: "returnRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReturnRecord,
    metadata: {
      apiName: "repairItem",
      displayName: "repairItem",
      pluralDisplayName: "repairItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByJurisdiction = defineLink({
  apiName: "governedByJurisdiction",
  one: {
    object: objSafetyAssessment,
    metadata: {
      apiName: "jurisdictions",
      displayName: "jurisdictions",
      pluralDisplayName: "jurisdictions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryJurisdiction,
    metadata: {
      apiName: "safetyAssessment",
      displayName: "safetyAssessment",
      pluralDisplayName: "safetyAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterRepairItem = defineCreateObjectAction({
  objectType: objRepairItem,
  apiName: "register-repair-item",
  displayName: "Register Repair Item",
  description: "Create a new repair item record at intake, capturing item category, damage description, and flammability class.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemId: reqStr(),
    itemCategory: reqStr(),
    damageDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductSafetyAssessment = defineCreateObjectAction({
  objectType: objSafetyAssessment,
  apiName: "conduct-safety-assessment",
  displayName: "Conduct Safety Assessment",
  description: "Create or update a regulatory safety assessment for a repair item, recording flammability test results and compliance score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentId: reqStr(),
    jurisdictionCode: reqStr(),
    flammabilityTestResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignRepairWorkOrder = defineCreateObjectAction({
  objectType: objRepairWorkOrder,
  apiName: "assign-repair-work-order",
  displayName: "Assign Repair Work Order",
  description: "Create a new work order and assign it to a certified operator for a specific repair item.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workOrderId: reqStr(),
    assignedOperatorId: reqStr(),
    estimatedHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteRepairPhase = defineCreateObjectAction({
  objectType: objRepairWorkOrder,
  apiName: "complete-repair-phase",
  displayName: "Complete Repair Phase",
  description: "Advance the repair phase on a work order and record actual hours consumed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workOrderId: reqStr(),
    assignedOperatorId: reqStr(),
    estimatedHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordItemReturn = defineCreateObjectAction({
  objectType: objReturnRecord,
  apiName: "record-item-return",
  displayName: "Record Item Return",
  description: "Log the return of a repaired item to its owner, confirming final safety and flammability compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    returnId: reqStr(),
    returnTimestamp: reqTs(),
    returnCondition: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
