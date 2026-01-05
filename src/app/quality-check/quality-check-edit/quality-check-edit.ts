import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-quality-check-edit',
  imports: [ReactiveFormsModule],
  templateUrl: './quality-check-edit.html',
  styleUrl: './quality-check-edit.css',
})
export class QualityCheckEdit {

  form: FormGroup;
  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<QualityCheckEdit>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.form = this.fb.group({
      quality_check_id: [data.quality_check_id],
      work_order_id: [data.work_order_id, Validators.required], 
      production_stage: [data.production_stage, Validators.required], 
      inspected_quantity: [data.inspected_quantity], 
      defect_quantity: [data.defect_quantity], 
      defect_type: [data.defect_type], 
      severity: [data.severity], 
      inspection_result: [data.inspection_result], 
      corrective_action: [data.corrective_action], 
      inspector_id: [data.inspector_id], 
      inspection_date: [data.inspection_date], remarks: [data.remarks]
      });
    }

    save() { if (this.form.valid) { this.dialogRef.close(this.form.value); } } 
    cancel() { this.dialogRef.close(); }

}
