export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9524" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-952-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.furniturerepairisic9524" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9524" as const;
export const ONTOLOGY_DISPLAY_NAME = "Furniture & Home Furnishings Repair Ontology" as const;
export const ONTOLOGY_SUMMARY = "ISIC Rev.5 9524 domain ontology covering item intake, regulatory safety assessment, repair execution, and item return for furniture and home furnishings repair operations." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/furniture-repair-isic-9524-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RepairItem": "entityId",
  "SafetyAssessment": "entityId",
  "RepairWorkOrder": "entityId",
  "OperatorProfile": "entityId",
  "ReturnRecord": "entityId",
  "RegulatoryJurisdiction": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-repair-item": {
    "objectType": "RepairItem",
    "primaryKey": "entityId"
  },
  "conduct-safety-assessment": {
    "objectType": "SafetyAssessment",
    "primaryKey": "entityId"
  },
  "assign-repair-work-order": {
    "objectType": "RepairWorkOrder",
    "primaryKey": "entityId"
  },
  "complete-repair-phase": {
    "objectType": "RepairWorkOrder",
    "primaryKey": "entityId"
  },
  "record-item-return": {
    "objectType": "ReturnRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
