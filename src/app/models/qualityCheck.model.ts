export interface QualityCheckInterface {
  quality_check_id: string;
  work_order_id: number;
  production_stage: string;
  inspected_quantity: number;
  severity: 'MINOR' | 'MAJOR' | 'CRITICAL';
  inspection_result: 'PASS' | 'FAIL' | 'PENDING';
  corrective_action: string;
  inspector_id: string;
  inspection_date: string;
  remarks: string;
  defects: {
    defect_quantity: number;
    defect_type: "Scratch" | "Crack" | "Dimension";
  }[];
  rescheduled_from?: string;
  reschedules?: RescheduleRecord[];
  reschedule_status?: "RESCHEDULED" | "NOT_RESCHEDULED";   // 👈 new field
}

export interface RescheduleRecord {
  quality_check_id: string;
  inspection_result: 'PASS' | 'FAIL' | 'PENDING';
  inspection_date: string;
  inspector_id: string;
  remarks?: string;
}
// #TODO: make inspection date of Date type, quality_check_id: number