
import { Component, effect, inject } from '@angular/core';
import { Router } from '@angular/router';

import { Product } from '../models';
import { ProductStoreService } from './product-store.service';

// Child components (standalone)
import { ProductToolbarComponent } from './product-toolbar.component/product-toolbar.component';
import { ProductFormComponent } from './product-form.component/product-form.component';
import { ProductListComponent } from './product-list.component/product-list.component';
import { Snackbar } from '../components/snackbar/snackbar';

import { NgIf } from '@angular/common';

import { MatDialog, MatDialogModule } from '@angular/material/dialog';

// ⬇️ NEW: import BomService
import { BomService } from '../bom.component/bom-service';
import { BomComponent } from "../bom.component/bom.component";

type SearchMode = 'all' | 'id' | 'name' | 'category';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [
    ProductToolbarComponent,
    ProductListComponent,
    Snackbar,
    NgIf,
    MatDialogModule
],
  templateUrl: './product.html',
  styleUrls: ['./product.css'],
})
export class ProductComponent {
  // Services
  store = inject(ProductStoreService);
  private router = inject(Router);
  private dialog = inject(MatDialog);

  // ⬇️ NEW: BomService
  private bomSvc = inject(BomService);

  // Signals
  showAddForm = this.store.showAddForm;
  visibleProducts = this.store.visibleProducts;
  
  private dialogOpen = false;

  // --- Toolbar handlers ---
  onSearchQueryChange(q: string) { this.store.setSearchQuery(q); }
  onSearchModeChange(mode: SearchMode) { this.store.setSearchMode(mode); }
  onShowInactiveChange(v: boolean) { this.store.setShowInactive(v); }
  onClearSearch() { this.store.setSearchQuery(''); }
  onAddClick() { this.store.startAdd(); }

  constructor() {
    // Open dialog when showAddForm() flips to true
    effect(() => {
      const shouldOpen = this.showAddForm(); // signal
      if (shouldOpen && !this.dialogOpen) {
        this.openAddDialog();
      }
    });
  }

 
// product.component.ts (only the dialog handling changed)
private openAddDialog(): void {
  this.dialogOpen = true;

  const dialogRef = this.dialog.open(ProductFormComponent, {
    width: '520px',
    disableClose: false,
  });

  dialogRef.afterClosed().subscribe(result => {
    this.dialogOpen = false;

    if (!result) {
      if (this.showAddForm()) this.store.cancelAdd();
      return;
    }

    const { product, rawMaterialIds } = result as {
      product: Omit<Product, 'productId'>; // matches your form model
      rawMaterialIds: string[];
    };

    // 1) Add product -> get productId back
    const addRes = this.store.addProduct(product);
    this.triggerSnackbar(addRes.message, addRes.ok ? 'success' : 'error');

    if (!addRes.ok) return;

    // 2) Use the returned productId for BOM creation
    const newProductId = addRes.productId;
    if(!newProductId) return;
  
    this.bomSvc.addBom(newProductId, rawMaterialIds);
     

    // 3) Close the add flow
    this.store.cancelAdd();
  });
}


  // snackbar fn
  showSnackbar = false;
  snackbarMessage = '';
  snackbarType: 'success' | 'error' = 'success';

  triggerSnackbar(message: string, type: 'success' | 'error') {
    this.snackbarMessage = message;
    this.snackbarType = type;
    this.showSnackbar = true;
  }

  onCancel() { this.store.cancelAdd(); }

  // --- List handlers ---
  onActivate(e: { id: string; name: string }) {
    if (!window.confirm(`Mark product "${e.name}" as Active?`)) return;
    const res = this.store.setProductState(e.id, 'Active');
    if (res.ok) alert(`Product "${e.name}" is now Active.`);
  }

  onDeactivate(e: { id: string; name: string }) {
    if (!window.confirm(`Mark product "${e.name}" as Inactive?`)) return;
    const res = this.store.setProductState(e.id, 'Inactive');
    if (res.ok) alert(`Product "${e.name}" is now Inactive.`);
  }
}

