import { Component } from '@angular/core';
import { SettingsStore } from './settings-store';
import { CommonModule, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Stage { id: number; name: string; }

@Component({
  selector: 'app-settings',
  imports: [NgFor, CommonModule, FormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings {

  categories: string[] = ['Default'];
  selectedCategory: string = 'Default';
  categoryStages: { [key: string]: Stage[] } = { Default: [] };

  newCategoryName = '';
  newStageName = '';
  stageIdCounter = 1;

  addCategory() {
    if (this.newCategoryName && !this.categories.includes(this.newCategoryName)) {
      this.categories.push(this.newCategoryName);
      this.categoryStages[this.newCategoryName] = [];
      this.selectedCategory = this.newCategoryName;
      this.newCategoryName = '';
    }
  }

  addStage() {
    if (this.newStageName && this.selectedCategory) {
      const newStage: Stage = { id: this.stageIdCounter++, name: this.newStageName };
      this.categoryStages[this.selectedCategory].push(newStage);
      this.newStageName = '';
    }
  }

  removeStage(stageId: number) {
    if (this.selectedCategory) {
      this.categoryStages[this.selectedCategory] = this.categoryStages[this.selectedCategory].filter(s => s.id !== stageId);
    }
  }

  stagesForCategory(category: string): Stage[] {
    return this.categoryStages[category] || [];
  }
}
