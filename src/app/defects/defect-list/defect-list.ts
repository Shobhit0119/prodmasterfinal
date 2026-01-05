import { Component, computed, Input, signal } from '@angular/core';
import { QualityCheckInterface } from '../../models/qualityCheck.model';
import { QualityCheckStoreService } from '../../quality-check/quality-check-store.service';
import { TableComponent } from '../../components/table-component/table-component';
import { RescheduleDialog } from '../reschedule-dialog/reschedule-dialog';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-defect-list',
  imports: [TableComponent, MatDialogModule, ReactiveFormsModule, CommonModule, FormsModule],
  templateUrl: './defect-list.html',
  styleUrl: './defect-list.css',
})
export class DefectList {

  @Input() defects: QualityCheckInterface[] = [];

  constructor(
    private qualityCheckStore: QualityCheckStoreService,
    private dialog: MatDialog,
    private router: Router
  ) {}

  // ngOnInit() { 
  //   this.defects = this.qualityCheckStore.visibleList().filter( qc => qc.inspection_result === 'FAIL' ); 
  // }

  goToDetails(qc: QualityCheckInterface) {
    this.router.navigate(['/defects', qc.quality_check_id]);
  }

  goToReschedule(item: QualityCheckInterface) {
    const dialogRef = this.dialog.open(RescheduleDialog, {
      width: '500px',
      data: item
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.qualityCheckStore.rescheduleInspection(item.quality_check_id, result);
      }
    });
  }

}

