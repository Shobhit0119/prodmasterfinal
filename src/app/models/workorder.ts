
// src/app/models.ts

export type WorkOrderStatus = 'Planned' | 'InProgress' | 'Completed' | 'Cancelled' | 'Paused';

export interface WorkOrderItem {
  productId: string;
  quantity: number;
}

// UI form model for items (no BOM)
export interface WorkOrderItemForm {
  productId: string;
  quantity: number;
}

// Typed controls for Angular typed forms
import { FormControl } from '@angular/forms';
export type WorkOrderItemControls = {
  productId: FormControl<string>;
  quantity: FormControl<number>;
};

export interface WorkOrder {
  workOrderId: string;
  items: WorkOrderItem[];
  plannedStart: string; // ISO date (YYYY-MM-DD)
  plannedEnd: string;   // ISO date (YYYY-MM-DD)
  actualStart?: string; // ISO date (YYYY-MM-DD)
  actualEnd?: string;   // ISO date (YYYY-MM-DD)
  status: WorkOrderStatus;

  // (Optional resource fields retained if you use them elsewhere)
  requiredMachines?: ResourceRequirement[];
  requiredLabor?: ResourceRequirement[];

  
/** Metadata */
  createdAt?: string;  // ISO timestamp
  updatedAt?: string;  // ISO timestamp

}

export interface ResourceRequirement {
  typeId: string; // machineTypeId or laborTypeId
  count: number;  // requested units for this order
}

export interface MachineType {
  machineTypeId: string;
  name: string;
  totalUnits: number;
  availableUnits: number; // current availability
}

export interface LaborType {
  laborTypeId: string;
  name: string; // department or role
  totalWorkers: number;
  availableWorkers: number; // current availability
}
``
