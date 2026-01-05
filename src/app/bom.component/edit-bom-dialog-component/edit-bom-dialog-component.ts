
import { Component, inject, signal, computed } from '@angular/core';
import { Bom, RawMaterial } from '../../models';
import { NgFor, NgIf } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { BomService } from '../bom-service';

@Component({
  selector: 'app-edit-bom-dialog-component',
  imports: [FormsModule, NgIf, NgFor],
  templateUrl: './edit-bom-dialog-component.html',
  styleUrl: './edit-bom-dialog-component.css',
})
export class EditBomDialogComponent {
  private bomSvc = inject(BomService);
  dialogRef = inject(MatDialogRef<EditBomDialogComponent>);
  data = inject(MAT_DIALOG_DATA) as { bom: Bom };

  /** Keep existing materials while editing */
  selectedMaterials = new Set<string>(this.data.bom.rawMaterialIds);

  /** Reactive search term */
  searchTerm = signal<string>('');

  /** Fully reactive filtered materials */
  filteredMaterials = computed<RawMaterial[]>(() => {
    const list = this.bomSvc.rawMaterials(); // read signal value
    const q = this.searchTerm().trim().toLowerCase();
    return q ? list.filter(m => m.rawMName.toLowerCase().includes(q)) : list;
  });

  /** Toggle a material id (add/remove) */
  toggleMaterial(id: string) {
    this.selectedMaterials.has(id)
      ? this.selectedMaterials.delete(id)
      : this.selectedMaterials.add(id);
  }

  /** Remove one material from the selected set */
  removeMaterial(id: string) {
    this.selectedMaterials.delete(id);
  }

  /** Save changes → bump version, archive old, keep latest */
  save() {
    this.bomSvc.updateBomMaterials(
      this.data.bom.bomId,
      Array.from(this.selectedMaterials)
    );
    this.dialogRef.close(true);
  }

  cancel() {
    this.dialogRef.close(false);
  }

  trackById(_: number, item: RawMaterial) {
    return item.rawMId;
  }
}
