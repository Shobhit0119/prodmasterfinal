
import { Injectable, signal, Signal, computed } from '@angular/core';
import { WorkOrder, WorkOrderItem, LaborType, ResourceRequirement, MachineType } from '../models';
import { INITIAL_WORKORDERS } from './initialworkorders';

@Injectable({ providedIn: 'root' })
export class WorkOrderService {
  // ===== Resource pools: store totals only; availability is computed from WOs =====
  private _machineTotals = signal<Pick<MachineType, 'machineTypeId' | 'name' | 'totalUnits'>[]>([
    { machineTypeId: 'MT-CNC',   name: 'CNC',   totalUnits: 500 },
    { machineTypeId: 'MT-PRESS', name: 'Press', totalUnits: 500 },
  ]);

  private _laborTotals = signal<Pick<LaborType, 'laborTypeId' | 'name' | 'totalWorkers'>[]>([
    { laborTypeId: 'LT-OP',   name: 'Operators',    totalWorkers: 10_000 },
    { laborTypeId: 'LT-WELD', name: 'Welding Dept', totalWorkers: 10_000 },
  ]);

  
// ===== Work orders store (your 30 seeded items) =====
private _workOrders = signal<WorkOrder[]>(INITIAL_WORKORDERS);



// constructor() {
//     // Normalize seed data: ensure createdAt/updatedAt exist.
//     const now = this.now();
//     this._workOrders.update(list =>
//       list.map(w => ({
//         ...w,
//         createdAt: w.createdAt ?? now,
//         updatedAt: w.updatedAt ?? now,
//       }))
//     );
//   }

  // ===== Signals exposed to components (computed availability) =====
  private readonly _activeStatuses = new Set<WorkOrder['status']>(['Planned', 'InProgress', 'Paused']);

  /** Aggregate reservation by type from active WOs */
  private _reservedByType = computed(() => {
    const machine: Record<string, number> = {};
    const labor:   Record<string, number> = {};
    for (const wo of this._workOrders()) {
      if (!this._activeStatuses.has(wo.status)) continue;
      for (const r of (wo.requiredMachines ?? [])) {
        machine[r.typeId] = (machine[r.typeId] ?? 0) + r.count;
      }
      for (const r of (wo.requiredLabor ?? [])) {
        labor[r.typeId] = (labor[r.typeId] ?? 0) + r.count;
      }
    }
    return { machine, labor };
  });

  /** Machine types with computed availability */
  machineTypes(): Signal<MachineType[]> {
    return computed(() => {
      const totals = this._machineTotals();
      const reserved = this._reservedByType().machine;
      return totals.map(m => ({
        machineTypeId: m.machineTypeId,
        name: m.name,
        totalUnits: m.totalUnits,
        availableUnits: Math.max(0, Math.min(m.totalUnits, m.totalUnits - (reserved[m.machineTypeId] ?? 0))),
      }));
    });
  }

  /** Labor types with computed availability */
  laborTypes(): Signal<LaborType[]> {
    return computed(() => {
      const totals = this._laborTotals();
      const reserved = this._reservedByType().labor;
      return totals.map(l => ({
        laborTypeId: l.laborTypeId,
        name: l.name,
        totalWorkers: l.totalWorkers,
        availableWorkers: Math.max(0, Math.min(l.totalWorkers, l.totalWorkers - (reserved[l.laborTypeId] ?? 0))),
      }));
    });
  }

  /** Work orders (readonly signal) */
  workOrders(): Signal<WorkOrder[]> {
    return this._workOrders.asReadonly();
  }

  // ===== Scheduling (no imperative availability changes) =====
  schedule(input: {
    items: WorkOrderItem[];
    plannedStart: string; // YYYY-MM-DD
    plannedEnd:   string; // YYYY-MM-DD
    requiredMachines?: ResourceRequirement[];
    requiredLabor?: ResourceRequirement[];
  }): string {
    const id = `WO-${Date.now()}`;
    const now = this.now();
    const wo: WorkOrder = {
      workOrderId: id,
      items: input.items,
      plannedStart: input.plannedStart,
      plannedEnd: input.plannedEnd,
      status: 'Planned',
      requiredMachines: input.requiredMachines ?? [],
      requiredLabor:    input.requiredLabor ?? [],
      createdAt: now,
      updatedAt: now,
    };
    this._workOrders.update(list => [...list, wo]);
    return id;
  }

  // ===== Status transitions (availability auto-updates via computed) =====
  start(workOrderId: string): void {
    const today = this.today();
    const now = this.now();
    this._workOrders.update(list =>
      list.map(w => w.workOrderId === workOrderId
        ? { ...w, status: 'InProgress', actualStart: today, updatedAt: now }
        : w)
    );
  }

  pause(workOrderId: string): void {
    const now = this.now();
    this._workOrders.update(list =>
      list.map(w => w.workOrderId === workOrderId
        ? { ...w, status: 'Paused', updatedAt: now }
        : w)
    );
  }

  resume(workOrderId: string): void {
    const now = this.now();
    this._workOrders.update(list =>
      list.map(w => w.workOrderId === workOrderId
        ? { ...w, status: 'InProgress', updatedAt: now }
        : w)
    );
  }

  complete(workOrderId: string): void {
    const today = this.today();
    const now = this.now();
    this._workOrders.update(list =>
      list.map(w => w.workOrderId === workOrderId
        ? { ...w, status: 'Completed', actualEnd: today, updatedAt: now }
        : w)
    );
  }

  cancel(workOrderId: string): void {
    const now = this.now();
    this._workOrders.update(list =>
      list.map(w => w.workOrderId === workOrderId
        ? { ...w, status: 'Cancelled', updatedAt: now }
        : w)
    );
  }

  // ===== Optional: Generic update helper =====
  /**
   * Apply partial updates to a work order and bump updatedAt.
   * Use this for future edits like planned dates, items, resource requirements, etc.
   */
  update(workOrderId: string, patch: Partial<WorkOrder>): void {
    const now = this.now();
    this._workOrders.update(list =>
      list.map(w => w.workOrderId === workOrderId
        ? { ...w, ...patch, updatedAt: now }
        : w)
    );
  }

  // ===== Helpers =====
  /** Returns 'YYYY-MM-DD' local date */
  private today(): string {
    return new Date().toISOString().slice(0, 10);
  }

  /** Returns ISO timestamp (UTC) */
  private now(): string {
    return new Date().toISOString();
  }
}
