import { computed, effect, Injectable, signal } from '@angular/core';
import { QualityCheckInterface } from '../models';
import { QualityCheckService } from './quality-check-service';

@Injectable({
  providedIn: 'root',
})
export class QualityCheckStoreService {
  // fetching data of quality check
  private _qualityCheckData = signal<QualityCheckInterface[]>([]);

  // initializing object and data
  constructor(private qualityCheckService: QualityCheckService) {
    effect(() => {
      this._qualityCheckData.set(this.qualityCheckService.getQualityCheckData()());
    })
  }

  visibleList = computed(() => {
    const items = this._qualityCheckData();
    return items;
  });

  defectsList = computed(() => { 
    const inspections = this._qualityCheckData(); 
    function findLatest(original: QualityCheckInterface): QualityCheckInterface { 
      let current = original; 
      while (true) { 
        const next = inspections.find(i => i.rescheduled_from === current.quality_check_id); 
        if (!next) break; current = next; 
      } 
      return current; 
    } 
    return inspections.filter(i => { 
      if (i.rescheduled_from) 
      return false; const latest = findLatest(i); 
    return latest.inspection_result === 'FAIL' || latest.inspection_result === 'PENDING'; 
  }); 
});

  addInspection(model: Omit<QualityCheckInterface, 'quality_check_id'>) {
    const res = this.qualityCheckService.addInspection(model);
    return res;
  }

updateInspection(updated: QualityCheckInterface) {
  const current = this._qualityCheckData();
  const index = current.findIndex(i => i.quality_check_id === updated.quality_check_id);

  if (index !== -1) {
    // Replace the updated inspection itself
    current[index] = updated;

    // If this inspection is a reschedule, update the original's reschedules[] entry
    if (updated.rescheduled_from) {
      const originalIndex = current.findIndex(i => i.quality_check_id === updated.rescheduled_from);
      if (originalIndex !== -1) {
        const original = current[originalIndex];
        const reschedules = original.reschedules || [];

        // Find the matching reschedule record
        const resIndex = reschedules.findIndex(r => r.quality_check_id === updated.quality_check_id);
        if (resIndex !== -1) {
          reschedules[resIndex] = {
            ...reschedules[resIndex],
            inspection_result: updated.inspection_result,
            inspection_date: updated.inspection_date,
            inspector_id: updated.inspector_id,
            remarks: updated.remarks
          };
        }

        // Replace the original with updated reschedules
        current[originalIndex] = {
          ...original,
          reschedules,
          reschedule_status: 'RESCHEDULED'
        };
      }
    }

    this._qualityCheckData.set([...current]);
  }
}

  failedInspections = computed(() => {
    const inspections = this._qualityCheckData();

    function findLatest(original: QualityCheckInterface): QualityCheckInterface {
      let current = original;
      while (true) {
        const next = inspections.find(i => i.rescheduled_from === current.quality_check_id);
        if (!next) break;
        current = next;
      }
      return current;
    }

    return inspections.filter(i => {
      if (i.rescheduled_from) return false; // only originals
      const latest = findLatest(i);
      return latest.inspection_result === 'FAIL' || latest.inspection_result === 'PENDING';
    });
  });


  //  rescheduleInspection(originalId: string, input: Omit<QualityCheckInterface, 'quality_check_id'>) {
  //   this.qualityCheckService.rescheduleInspection(originalId, input);
  // }

  rescheduleInspection(originalId: string, input: Omit<QualityCheckInterface, 'quality_check_id'>): QualityCheckInterface {
    const newInspection = this.qualityCheckService.rescheduleInspection(originalId, input);
    this._qualityCheckData.set([...this._qualityCheckData(), newInspection]); // keep store in sync
    return newInspection;
  }


}
