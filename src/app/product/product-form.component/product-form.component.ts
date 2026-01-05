
import { Component, Output, EventEmitter, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

import { Product, Bom, RawMaterial } from '../../models';
import { BomService } from '../../bom.component/bom-service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css'],
})
export class ProductFormComponent {
  /** Single dialog manages product + raw materials */
  private dialogRef = inject(MatDialogRef<ProductFormComponent>);
  readonly bomSvc = inject(BomService);

  /** Dialog data includes BOM (for existing material IDs) and optional product */
  data = inject(MAT_DIALOG_DATA) as { bom: Bom; product?: Product };

  /** Optional outputs for non-dialog consumers */
  @Output() save = new EventEmitter<Omit<Product, 'productId' | 'bomVersion'>>();
  @Output() cancel = new EventEmitter<void>();

  /** Product model (without id/version) */
  model: Omit<Product, 'productId' | 'bomVersion'> = {
    name: this.data?.product?.name ?? '',
    category: this.data?.product?.category ?? '',
    state: this.data?.product?.state ?? 'Active',
  };

  /** Signals for search & selection */
  searchTerm = signal<string>('');

  /** Hold SELECTED IDs only (string[]) */
  selectedMaterialIds = signal<string[]>(Array.from(this.data?.bom?.rawMaterialIds ?? []));

  /** Filtered materials from the service */
  filteredMaterials = computed<RawMaterial[]>(() => {
    const list = this.bomSvc.rawMaterials(); // expected to return RawMaterial[]
    const q = this.searchTerm().trim().toLowerCase();
    return q ? list.filter(m => m.rawMName.toLowerCase().includes(q)) : list;
  });

  /** Build an id -> name map once, reactively */
  materialNameMap = computed<Map<string, string>>(() => {
    const source = this.bomSvc.rawMaterials(); // full catalog
    const map = new Map<string, string>();
    for (const m of source) {
      map.set(String(m.rawMId), m.rawMName);
    }
    return map;
  });

  /** Helper readable from template */
  materialNameById(id: string): string {
    return this.materialNameMap().get(String(id)) ?? id;
  }

  /** ngModelChange handler for <select multiple> */
  onSelectChange(ids: string[]) {
    this.selectedMaterialIds.set(Array.isArray(ids) ? ids : []);
  }

  /** Deselect one (used from chip/list) */
  removeMaterial(id: string) {
    this.selectedMaterialIds.set(this.selectedMaterialIds().filter(x => x !== id));
  }

  /** Save returns both model + selected IDs */
  onSave() {
    this.save.emit(this.model);
    this.dialogRef.close({
      product: this.model,
      rawMaterialIds: this.selectedMaterialIds(), // array of IDs
    });
  }

  onCancel() {
    this.cancel.emit();
    this.model = { name: '', category: '', state: 'Active' };
    this.selectedMaterialIds.set([]);
    this.dialogRef.close(null);
  }
}
