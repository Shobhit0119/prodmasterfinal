import { Component, computed, inject, signal } from '@angular/core';
import { QualityCheckList } from "./quality-check-list/quality-check-list";
import { QualityCheckStoreService } from './quality-check-store.service';
import { Button } from "../components/button/button";
import { QualityCheckInterface } from '../models';
import { MatDialog } from '@angular/material/dialog';
import { QualityCheckDialog } from './quality-check-dialog/quality-check-dialog';
import { QualityCheckEdit } from './quality-check-edit/quality-check-edit';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-quality-check',
  imports: [QualityCheckList, Button, FormsModule, CommonModule],
  templateUrl: './quality-check.html',
  styleUrl: './quality-check.css',
})
export class QualityCheck {
  // service
  qualityCheckStore = inject(QualityCheckStoreService);

  visibleList = this.qualityCheckStore.visibleList;

  constructor(private dialog: MatDialog) { }

    searchText = signal(''); searchBy = signal<'all' | 'quality_check_id' | 'work_order_id' | 'inspection_result' | 'production_stage' | 'severity'>('all'); 

      filteredInspections = computed(() => {
    const all = this.qualityCheckStore.visibleList(); 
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

  // quality-check-store.service.ts
  addInspection() {
    const dialogRef = this.dialog.open(QualityCheckDialog, { width: '400px' });

    dialogRef.afterClosed().subscribe(result => { if (result) { this.qualityCheckStore.addInspection(result); } });
  }

  goToEdit(item: QualityCheckInterface) {
    const dialogRef = this.dialog.open(QualityCheckEdit, {
      width: '500px', data: { ...item }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.qualityCheckStore.updateInspection(result);
      }
    });
  }

}
