// manufacturing-report.model.ts
export interface ManufacturingReport {
  report_id: number;
  plant_id: string;
  report_type: 'Efficiency' | 'Defect' | 'Compliance';
  from_date: string;   // ISO date string
  to_date: string;     // ISO date string
  total_work_orders: number;
  efficiency_score: number;   // percentage
  defect_rate: number;        // percentage
  compliance_status: 'COMPLIANT' | 'NON-COMPLIANT';
  generated_by: string;
  generated_date: string;     // ISO datetime string
}
