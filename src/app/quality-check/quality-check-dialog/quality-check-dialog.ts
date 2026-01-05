import { Component, EventEmitter, Inject, Output } from '@angular/core';
import { ReactiveFormsModule, FormsModule, FormGroup, FormBuilder, Validators, FormArray } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Button } from "../../components/button/button";
import { NgFor } from '@angular/common';
import { QualityCheckInterface } from '../../models';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-quality-check-dialog',
  imports: [MatFormFieldModule, MatInputModule, ReactiveFormsModule, Button, NgFor, FormsModule],
  templateUrl: './quality-check-dialog.html',
  styleUrl: './quality-check-dialog.css',
})
export class QualityCheckDialog {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<QualityCheckInterface>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ){
    this.form = this.fb.group({
      work_order_id: ['', Validators.required], production_stage: ['', Validators.required], inspected_quantity: ['', Validators.required], severity: ['MINOR', Validators.required], inspection_result: ['PASS', Validators.required], corrective_action: [''], 
      inspector_id: ['', Validators.required], inspection_date: ['', Validators.required], 
      remarks: [''], 
      defects: this.fb.array([this.createDefect()])
    })
  }

  createDefect(): FormGroup{
    return this.fb.group({
      defect_type: ['', Validators.required], defect_quantity: ['', Validators.required]
    })
  }

  get defects(): FormArray{
    return this.form.get('defects') as FormArray;
  }

  addDefect() { this.defects.push(this.createDefect()); }

  removeDefect(index: number) { if (index > 0) { this.defects.removeAt(index); } }

  save() { 
    if (this.form.valid) { 
      this.dialogRef.close(this.form.value); 
    } 
  } 
  
  cancel() { 
    this.dialogRef.close(); 
  }
}
