import { Component, computed, signal } from '@angular/core';
import { DefectList } from "./defect-list/defect-list";
import { QualityCheckStoreService } from '../quality-check/quality-check-store.service';
import { QualityCheckInterface } from '../models';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-defects',
  imports: [DefectList, CommonModule, FormsModule],
  templateUrl: './defects.html',
  styleUrl: './defects.css',
})
export class Defects {
  searchText = signal('');
  searchBy = signal<'all' | 'quality_check_id' | 'work_order_id' | 'inspection_result' | 'production_stage' | 'severity'>('all');

  constructor(private qualityCheckStore: QualityCheckStoreService) {}

  filteredDefects = computed(() => {
    const all = this.qualityCheckStore.defectsList(); // only FAIL inspections
    const text = this.searchText().toLowerCase();
    const field = this.searchBy();

    return all.filter(item => {
      if (!text) return true;
      if (field === 'all') {
        return (
          item.quality_check_id.toLowerCase().includes(text) ||
          String(item.work_order_id).toLowerCase().includes(text) ||
          item.inspection_result.toLowerCase().includes(text) ||
          item.production_stage.toLowerCase().includes(text) ||
          item.severity.toLowerCase().includes(text)
        );
      } else {
        const fieldValue = String(item[field as keyof QualityCheckInterface]).toLowerCase();
        return fieldValue.includes(text);
      }
    });
  });
}


