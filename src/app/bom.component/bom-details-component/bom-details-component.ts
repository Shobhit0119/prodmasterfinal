import { Component, computed, effect, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BomService } from '../../bom.component/bom-service';
import { Bom, RawMaterial } from '../../models';
import { NgIf, NgFor } from '@angular/common';

import { MatDialog } from '@angular/material/dialog';
import { EditBomDialogComponent } from '../edit-bom-dialog-component/edit-bom-dialog-component';

@Component({
  selector: 'app-bom-details-component',
  imports: [],
  templateUrl: './bom-details-component.html',
  styleUrl: './bom-details-component.css',
})
export class BomDetailsComponent {

isDownloading = false;

private route = inject(ActivatedRoute);
  private bomSvc = inject(BomService);
  private dialog = inject(MatDialog);

  /** productId from route param */
  productId = signal<string>('');

  /** Active BOMs for this product */
  bomsForProduct = computed<Bom[]>(() => {
    const pid = this.productId();
    return this.bomSvc.all().filter(b => b.productId === pid);
  });

  /** Obsolete BOMs for this product */
  obsoleteBomsForProduct = computed<Bom[]>(() => {
    const pid = this.productId();
    return this.bomSvc.Oball().filter(b => b.productId === pid);
  });

  /** Raw material name map (id -> name) */
  materialNameMap = computed<Map<string, string>>(() => {
    const map = new Map<string, string>();
    for (const m of this.bomSvc.rawMaterials()) {
      map.set(String(m.rawMId), (m as RawMaterial).rawMName);
    }
    return map;
  });

  materialNameById(id: string): string {
    return this.materialNameMap().get(String(id)) ?? id;
  }

  constructor() {
    // set productId from route
    effect(() => {
      const id = this.route.snapshot.paramMap.get('id') ?? '';
      this.productId.set(id);
    });
  }

  /** Open Edit BOM dialog for a specific BOM */
  openEditBomDialog(bom: Bom): void {
    const ref = this.dialog.open(EditBomDialogComponent, {
      width: '640px',
      disableClose: false,
      data: { bom }, // pass current BOM
    });
  }

  


onObseleteBomSelected(bomId: string | number): void {
  // Optional: show loading if you like
  this.isDownloading = true;

  // Directly trigger the download
  this.bomSvc.downloadBomPdfById(bomId);

  // Reset loading (jsPDF save is synchronous)
  this.isDownloading = false;
}





showObsolete = signal<boolean>(false);

// Toggle handler
toggleObsolete(): void {
  this.showObsolete.set(!this.showObsolete());
}

// Search query (already added earlier)
searchQuery = signal<string>('');

// Replace the filtered computed to filter ONLY by version (exact match)
filteredObsoleteBomsForProduct = computed<Bom[]>(() => {
  const list = this.obsoleteBomsForProduct();
  const q = this.searchQuery().trim();
  if (!q) return list;

  const version = Number(q);
  if (Number.isNaN(version)) {
    // If the query isn't a number, return empty (since we only filter by version)
    return [];
  }

  return list.filter(bom => bom.bomVersion === version);
});

// Input handlers (unchanged)
onSearchQueryChange(ev: Event): void {
  const input = ev.target as HTMLInputElement;
  this.searchQuery.set(input.value ?? '');
}

clearSearch(): void {
  this.searchQuery.set('');
}


}
