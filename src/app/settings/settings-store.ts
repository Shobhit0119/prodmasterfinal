import { computed, Injectable, signal } from '@angular/core';

export interface ProductionStage { id: number; name: string; }

@Injectable({
  providedIn: 'root',
})
export class SettingsStore {
  private _categories = signal<{ [key: string]: ProductionStage[] }>({});

  categories = this._categories.asReadonly();

  addCategory(name: string) { 
    const current = this._categories(); 
    if (!current[name]) { 
      this._categories.set({ ...current, [name]: [] }); 
    } 
  }

  addStage(category: string, stage: ProductionStage) { 
    const current = this._categories(); 
    const stages = current[category] || []; 
    this._categories.set({ ...current, [category]: [...stages, stage] }); 
  }

  removeStage(category: string, stageId: number) { 
    const current = this._categories(); 
    const stages = current[category] || []; 
    this._categories.set({ ...current, [category]: stages.filter(s => s.id !== stageId) }); 
  }

  getStages(category: string): ProductionStage[] { 
    return this._categories()[category] || []; 
  }
}
