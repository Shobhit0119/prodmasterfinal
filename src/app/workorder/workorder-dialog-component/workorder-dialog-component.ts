
// src/app/workorder/workorder-product-dialog.component.ts
import { Component, computed, inject, Signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';

import { Product } from '../../models';
import { ProductStoreService } from '../../product/product-store.service';

@Component({
  selector: 'app-workorder-product-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatListModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
  ],
  templateUrl: './workorder-dialog-component.html',
  styleUrls: ['./workorder-dialog-component.css'],
})
export class WorkOrderProductDialogComponent {
  private dialogRef = inject(MatDialogRef<WorkOrderProductDialogComponent>);
  private productStore = inject(ProductStoreService);

  visibleProducts: Signal<Product[]> = computed(() => this.productStore.visibleProducts());

  onSearchChange(event: Event) {
    const q = (event.target as HTMLInputElement).value ?? '';
    this.productStore.setSearchQuery?.(q);
  }

  /** Template-safe search clear handler */
  
clearSearch() {
  this.productStore.setSearchQuery?.('');
}


  selectProduct(p: Product) {
    this.dialogRef.close(p);
  }

  close() {
    this.dialogRef.close();
  }
}
