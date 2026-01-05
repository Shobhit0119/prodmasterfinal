import { Component, computed, EventEmitter, Input, Output, signal } from '@angular/core';
import { QualityCheckInterface } from '../../models';
import { TableComponent } from '../../components/table-component/table-component';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { QualityCheckStoreService } from '../quality-check-store.service';
import { QualityCheckEdit } from '../quality-check-edit/quality-check-edit';
import { QualityCheckDialog } from '../quality-check-dialog/quality-check-dialog';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-quality-check-list',
  imports: [TableComponent, FormsModule, CommonModule],
  templateUrl: './quality-check-list.html',
  styleUrl: './quality-check-list.css',
})
export class QualityCheckList {
  @Input() qualityCheck: QualityCheckInterface[] = [];
  @Output() viewDetails = new EventEmitter<string>();

  searchText = signal(''); searchBy = signal<'all' | 'quality_check_id' | 'work_order_id' | 'inspection_result' | 'production_stage' | 'severity'>('all'); 

  filteredInspections = computed(() => {
    const all = this.qualityCheck;
    const text = this.searchText().toLowerCase(); const field = this.searchBy();

    return all.filter(item => { 
      if (!text) return true; 
      if (field === 'all') { 
        return (item.quality_check_id.toLowerCase().includes(text) || String(item.work_order_id).toLowerCase().includes(text) || item.inspection_result.toLowerCase().includes(text) || item.production_stage.toLowerCase().includes(text) || item.severity.toLowerCase().includes(text)); 
      } 
      else { 
        const fieldValue = String(item[field as keyof QualityCheckInterface]).toLowerCase(); 
        return fieldValue.includes(text); 

        } 
      });
  });

  details(qc: QualityCheckInterface) {
    this.viewDetails.emit(qc.quality_check_id);
    console.log(qc.quality_check_id, "qc")
  }

  constructor(private router: Router, private dialog: MatDialog,
    private qualityCheckStore: QualityCheckStoreService) { }

  openAddDialog() {
    const dialogRef = this.dialog.open(QualityCheckDialog, { width: '500px' });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.qualityCheckStore.addInspection(result);
      }
    });
  }


  goToDetails(qc: QualityCheckInterface) {
    this.router.navigate(['/qualityCheck', qc.quality_check_id]);
  }

  goToEdit(item: QualityCheckInterface) {
    const dialogRef = this.dialog.open(QualityCheckEdit, { width: '500px', data: { ...item } });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.qualityCheckStore.updateInspection(result);
      }
    });
  }

}
