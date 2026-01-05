
// src/app/workorder/workorder.ts
import { Component, computed, inject, OnInit, signal, Signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormGroup,
  FormBuilder,
  Validators,
  FormArray,
  FormControl,
} from '@angular/forms';

import { ProductService } from '../product/product-service';
import { BomService } from '../bom.component/bom-service'; // if used elsewhere
import {
  Product,
  ResourceRequirement,
  WorkOrderItem,
  WorkOrderItemForm,
  WorkOrderItemControls,
  MachineType,
  LaborType,
  WorkOrder,
} from '../models';

import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card'
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSelectModule } from '@angular/material/select';

import { WorkOrderService } from './workorder-service';
import { WorkOrderProductDialogComponent } from './workorder-dialog-component/workorder-dialog-component';
import { Snackbar } from '../components/snackbar/snackbar';
import { MatToolbar } from '@angular/material/toolbar';
import { RouterLink } from '@angular/router';

type RequirementControls = {
  typeId: FormControl<string>;
  count: FormControl<number>;
};

@Component({
  selector: 'app-workorder',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    // Material
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatTooltipModule,
    MatSelectModule,
    CommonModule,
    Snackbar,
    MatCardModule,
    MatToolbar,
    RouterLink
  ],
  templateUrl: './workorder.html',
  styleUrls: ['./workorder.css'],
})
export class Workorder implements OnInit {
  

ngOnInit() {
    const state = history.state as {
      snackbar?: { message: string; type: 'success' | 'error'; duration?: number };
    };
    if (state?.snackbar?.message) {
      const { message, type } = state.snackbar;
      this.showSnackbar(message, type);
      // Clear state so back/forward doesn't re-trigger
      history.replaceState({}, document.title);
    }
  }


private woService = inject(WorkOrderService);
productservice = inject(ProductService)

productById(id: string) {
  return this.productservice.getProductById(id);
}



productNamesByWO = computed(() => {
    const orders = this.workOrders();
    const outer = new Map<string, Map<string, string>>();

    for (const wo of orders) {
      const inner = new Map<string, string>();
      for (const item of wo.items) {
        const product = this.productservice.getProductById(item.productId);
        inner.set(item.productId, product?.name ?? item.productId); // fallback to ID
      }
      outer.set(wo.workOrderId, inner);
    }
    return outer;
  });

  


  workOrders = this.woService.workOrders();

  // Snackbar signals
  snackbarOpen = signal(false);
  snackbarMessage = signal('');
  snackbarType = signal<'success' | 'error'>('success');

  private showSnackbar(message: string, type: 'success' | 'error' = 'success') {
    this.snackbarMessage.set(message);
    this.snackbarType.set(type);
    this.snackbarOpen.set(true);
  }
  onSnackbarClosed() { this.snackbarOpen.set(false); }

  // Actions
  start(woId: string) {
    this.woService.start(woId);
    this.showSnackbar(`WO ${woId} started`, 'success');
  }
  pause(woId: string) {
    this.woService.pause(woId);
    this.showSnackbar(`WO ${woId} paused`, 'success');
  }
  resume(woId: string) {
    this.woService.resume(woId);
    this.showSnackbar(`WO ${woId} resumed`, 'success');
  }
  complete(woId: string) {
    
    this.woService.complete(woId);
    this.showSnackbar(`WO ${woId} completed`, 'success');
  }
  cancel(woId: string) {
    
    this.woService.cancel(woId);
    this.showSnackbar(`WO ${woId} cancelled`, 'success');
  }
}


