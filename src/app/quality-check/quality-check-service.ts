import { Injectable, signal } from '@angular/core';
import { QualityCheckInterface } from '../models';

@Injectable({
  providedIn: 'root',
})
export class QualityCheckService {
  // data
private readonly _qualityCheckData = signal<QualityCheckInterface[]>([
  {
    quality_check_id: "1001",
    work_order_id: 501,
    production_stage: "Assembly",
    inspected_quantity: 200,
    severity: "MINOR",
    inspection_result: "PASS",
    corrective_action: "Polished surface",
    inspector_id: "INS001",
    inspection_date: "2025-12-20",
    remarks: "Minor scratches, acceptable",
    defects: [
      { defect_type: "Scratch", defect_quantity: 5 },
      { defect_type: "Crack", defect_quantity: 12 }
    ],
    rescheduled_from: undefined,
    reschedules: [],
    reschedule_status: "NOT_RESCHEDULED"
  },
  {
    quality_check_id: "1002",
    work_order_id: 502,
    production_stage: "Welding",
    inspected_quantity: 150,
    severity: "MAJOR",
    inspection_result: "FAIL",
    corrective_action: "Re - weld defective joints",
    inspector_id: "INS002",
    inspection_date: "2025-12-20",
    remarks: "Cracks found in 8% of pieces",
    defects: [
      { defect_type: "Crack", defect_quantity: 12 }
    ],
    rescheduled_from: undefined,
    reschedules: [],
    reschedule_status: "NOT_RESCHEDULED"
  },
  {
    quality_check_id: "1003",
    work_order_id: 503,
    production_stage: "Painting",
    inspected_quantity: 300,
    severity: "MINOR",
    inspection_result: "PASS",
    corrective_action: "Repaint affected units",
    inspector_id: "INS003",
    inspection_date: "2025-12-21",
    remarks: "Surface scratches corrected",
    defects: [
      { defect_type: "Scratch", defect_quantity: 10 }
    ],
    rescheduled_from: undefined,
    reschedules: [],
    reschedule_status: "NOT_RESCHEDULED"
  },
  {
    quality_check_id: "1004",
    work_order_id: 504,
    production_stage: "Machining",
    inspected_quantity: 120,
    severity: "CRITICAL",
    inspection_result: "FAIL",
    corrective_action: "Recalibrated machine",
    inspector_id: "INS004",
    inspection_date: "2025-12-21",
    remarks: "Critical dimensional mismatch",
    defects: [
      { defect_type: "Dimension", defect_quantity: 3 }
    ],
    rescheduled_from: undefined,
    reschedules: [],
    reschedule_status: "NOT_RESCHEDULED"
  },
  {
    quality_check_id: "1005",
    work_order_id: 505,
    production_stage: "Assembly",
    inspected_quantity: 250,
    severity: "MAJOR",
    inspection_result: "FAIL",
    corrective_action: "Replaced defective parts",
    inspector_id: "INS005",
    inspection_date: "2025-12-21",
    remarks: "Cracks in welded joints",
    defects: [
      { defect_type: "Crack", defect_quantity: 7 }
    ],
    rescheduled_from: undefined,
    reschedules: [],
    reschedule_status: "NOT_RESCHEDULED"
  },
  {
    quality_check_id: "1006",
    work_order_id: 506,
    production_stage: "Packaging",
    inspected_quantity: 400,
    severity: "MINOR",
    inspection_result: "PASS",
    corrective_action: "Repacked items",
    inspector_id: "INS006",
    inspection_date: "2025-12-22",
    remarks: "Minor packaging scratches",
    defects: [
      { defect_type: "Scratch", defect_quantity: 2 }
    ],
    rescheduled_from: undefined,
    reschedules: [],
    reschedule_status: "NOT_RESCHEDULED"
  },
  {
    quality_check_id: "1007",
    work_order_id: 507,
    production_stage: "Heat Treatment",
    inspected_quantity: 180,
    severity: "CRITICAL",
    inspection_result: "FAIL",
    corrective_action: "Adjusted furnace settings",
    inspector_id: "INS007",
    inspection_date: "2025-12-22",
    remarks: "High crack rate due to overheating",
    defects: [
      { defect_type: "Crack", defect_quantity: 15 }
    ],
    rescheduled_from: undefined,
    reschedules: [],
    reschedule_status: "NOT_RESCHEDULED"
  },
  {
    quality_check_id: "1008",
    work_order_id: 508,
    production_stage: "Painting",
    inspected_quantity: 220,
    severity: "MAJOR",
    inspection_result: "FAIL",
    corrective_action: "Repaint and resize",
    inspector_id: "INS008",
    inspection_date: "2025-12-22",
    remarks: "Paint thickness exceeded tolerance",
    defects: [
      { defect_type: "Dimension", defect_quantity: 6 }
    ],
    rescheduled_from: undefined,
    reschedules: [],
    reschedule_status: "NOT_RESCHEDULED"
  },
  {
    quality_check_id: "1009",
    work_order_id: 509,
    production_stage: "Assembly",
    inspected_quantity: 350,
    severity: "MINOR",
    inspection_result: "PASS",
    corrective_action: "Buffed scratches",
    inspector_id: "INS009",
    inspection_date: "2025-12-22",
    remarks: "Minor scratches corrected",
    defects: [
      { defect_type: "Scratch", defect_quantity: 4 }
    ],
    rescheduled_from: undefined,
    reschedules: [],
    reschedule_status: "NOT_RESCHEDULED"
  },
  {
    quality_check_id: "1010",
    work_order_id: 510,
    production_stage: "Final Inspection",
    inspected_quantity: 500,
    severity: "CRITICAL",
    inspection_result: "FAIL",
    corrective_action: "Rejected batch",
    inspector_id: "INS010",
    inspection_date: "2025-12-22",
    remarks: "Batch rejected due to dimensional errors",
    defects: [
      { defect_type: "Dimension", defect_quantity: 20 }
    ],
    rescheduled_from: undefined,
    reschedules: [],
    reschedule_status: "NOT_RESCHEDULED"
  }
]);

  getQualityCheckData() {
    return this._qualityCheckData;
  }

  getQualityCheckById(id: string): QualityCheckInterface | undefined {
    return this._qualityCheckData().find(qc => qc.quality_check_id === id);
  }

  addInspection(input: Omit<QualityCheckInterface, 'quality_check_id'>): { ok: boolean; message: string } {
    const list = this._qualityCheckData();

    const nextId = this.getNextId(list);

    const newInspection: QualityCheckInterface = {
      ...input,
      quality_check_id: String(nextId)
    };

    this._qualityCheckData.update(arr => [...arr, newInspection]);

    return { ok: true, message: `Inspection '${nextId}' added.` };
  }

  private getNextId(list: QualityCheckInterface[]): string {
    if (list.length === 0) return '1';
    const maxNum = list
      .map(p => Number.parseInt(p.quality_check_id))
      .reduce((a, b) => Math.max(a, b), 0);
    return String(maxNum + 1);
  }

  // rescheduleInspection(originalId: string, input: Omit<QualityCheckInterface, 'quality_check_id'>): QualityCheckInterface {
  //   const list = this._qualityCheckData();
  //   const nextId = this.getNextId(list);

  //   const newInspection: QualityCheckInterface = {
  //     ...input,
  //     quality_check_id: String(nextId),
  //     rescheduled_from: originalId,
  //     inspection_result: 'PENDING'
  //   };

  //   this._qualityCheckData.update(arr => [...arr, newInspection]);
  //   return newInspection;
  // }

rescheduleInspection(originalId: string, input: Omit<QualityCheckInterface, 'quality_check_id'>): QualityCheckInterface {
  const list = this._qualityCheckData();
  const nextId = this.getNextId(list);

  const newInspection: QualityCheckInterface = {
    ...input,
    quality_check_id: String(nextId),
    rescheduled_from: originalId,
    inspection_result: 'PENDING',
    reschedule_status: 'RESCHEDULED' as const,
    reschedules: []
  };

  const updatedList = list.map(i => {
    if (i.quality_check_id === originalId) {
      const reschedules = i.reschedules || [];
      return {
        ...i,
        reschedule_status: 'RESCHEDULED' as const,
        reschedules: [
          ...reschedules,
          {
            quality_check_id: newInspection.quality_check_id,
            inspection_result: newInspection.inspection_result,
            inspection_date: newInspection.inspection_date,
            inspector_id: newInspection.inspector_id,
            remarks: newInspection.remarks
          }
        ]
      };
    }
    return i;
  });

  this._qualityCheckData.set([...updatedList, newInspection]);
  return newInspection;
}


}
