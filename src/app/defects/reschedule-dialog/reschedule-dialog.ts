import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { QualityCheckInterface } from '../../models/qualityCheck.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reschedule-dialog',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reschedule-dialog.html',
  styleUrl: './reschedule-dialog.css',
})
export class RescheduleDialog {
  form: FormGroup;

  constructor(private fb: FormBuilder,
    private dialogRef: MatDialogRef<RescheduleDialog>,
    @Inject(MAT_DIALOG_DATA) public data: QualityCheckInterface
  ) {

    this.form = this.fb.group({
      work_order_id: [data.work_order_id, Validators.required],
      production_stage: [data.production_stage, Validators.required],
      inspected_quantity: [data.inspected_quantity, Validators.required],
      severity: [data.severity, Validators.required],
      corrective_action: [''],
      inspector_id: ['', Validators.required],
      inspection_date: [this.toIsoDate(data.inspection_date) || '', Validators.required],
      remarks: [''],
    });

  }

  private toIsoDate(dateStr: string): string | null { 
    const parts = dateStr.split('-'); if (parts.length === 3) { 
      return `${parts[2]}-${parts[1]}-${parts[0]}`; 
    } 
    return null; 
  }

save() {
  if (this.form.valid) {
    this.dialogRef.close({
      ...this.form.value,
      inspection_result: 'PENDING',
      rescheduled_from: this.data.quality_check_id,
      reschedule_status: 'RESCHEDULED'   
    });
  }
}


  cancel() {
    this.dialogRef.close();
  }
}
