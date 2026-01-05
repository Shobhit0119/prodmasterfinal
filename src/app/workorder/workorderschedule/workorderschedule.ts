
import { Component, computed, inject, signal, Signal } from '@angular/core'
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormGroup,
  FormBuilder,
  Validators,
  FormArray,
  FormControl,
} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

import { ProductService } from '../../product/product-service';
import {
  Product,
  ResourceRequirement,
  WorkOrderItem,
  WorkOrderItemForm,
  WorkOrderItemControls,
  MachineType,
  LaborType,
} from '../../models';

import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSelectModule } from '@angular/material/select';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';

import { WorkOrderService } from '../workorder-service';
import { WorkOrderProductDialogComponent } from '../workorder-dialog-component/workorder-dialog-component';
import { Snackbar } from '../../components/snackbar/snackbar';

type RequirementControls = {
  typeId: FormControl<string>;
  count: FormControl<number>;
};

@Component({
  selector: 'app-workorderschedule',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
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
    MatToolbarModule,
    MatCardModule,
    Snackbar,
  ],
  templateUrl: './workorderschedule.html',
  styleUrl: './workorderschedule.css',
})
export class Workorderschedule {
  private productService = inject(ProductService);
  private woService = inject(WorkOrderService);
  private dialog = inject(MatDialog);
  private fb = inject(FormBuilder);
  private router = inject(Router);

  // Products (active only)
  products: Signal<Product[]> = this.productService.getProducts();
  activeProducts = computed(() => this.products().filter(p => p.state === 'Active'));

  // Resources
  machineTypes: Signal<MachineType[]> = this.woService.machineTypes();
  laborTypes: Signal<LaborType[]> = this.woService.laborTypes();

  // Snackbar (for local validation errors)
  snackbarOpen = signal(false);
  snackbarMessage = signal('');
  snackbarType = signal<'success' | 'error'>('error'); // default to error for validations
  private showSnackbar(message: string, type: 'success' | 'error' = 'error') {
    this.snackbarMessage.set(message);
    this.snackbarType.set(type);
    this.snackbarOpen.set(true);
  }
  onSnackbarClosed() { this.snackbarOpen.set(false); }

  // ===== Main WO Form =====
  woForm = this.fb.group({
    plannedStart: this.fb.nonNullable.control<string>('', { validators: [Validators.required] }),
    plannedEnd: this.fb.nonNullable.control<string>('', { validators: [Validators.required] }),
    items: this.fb.array<FormGroup<WorkOrderItemControls>>([]),
  });

  // ===== Requirements via dropdown + quantity =====
  reqMachinesArray = this.fb.array<FormGroup<RequirementControls>>([]);
  reqLaborArray = this.fb.array<FormGroup<RequirementControls>>([]);

  constructor() {
    this.addItemRow();
    this.addMachineRequirementRow();
    this.addLaborRequirementRow();
  }

  // ---- Items helpers ----
  get itemsArray(): FormArray<FormGroup<WorkOrderItemControls>> {
    return this.woForm.get('items') as FormArray<FormGroup<WorkOrderItemControls>>;
  }

  addItemRow() {
    const row = this.fb.nonNullable.group<WorkOrderItemControls>({
      productId: this.fb.nonNullable.control('', { validators: [Validators.required] }),
      quantity: this.fb.nonNullable.control(1, {
        validators: [Validators.required, Validators.min(1)],
      }),
    });
    this.itemsArray.push(row);
  }

  removeItemRow(index: number) {
    if (this.itemsArray.length > 1) this.itemsArray.removeAt(index);
  }

  addMachineRequirementRow() {
    const row = this.fb.nonNullable.group<RequirementControls>({
      typeId: this.fb.nonNullable.control('', { validators: [Validators.required] }),
      count: this.fb.nonNullable.control(0, { validators: [Validators.required, Validators.min(0)] }),
    });
    this.reqMachinesArray.push(row);
  }

  removeMachineRequirementRow(index: number) {
    if (this.reqMachinesArray.length > 1) this.reqMachinesArray.removeAt(index);
  }

  addLaborRequirementRow() {
    const row = this.fb.nonNullable.group<RequirementControls>({
      typeId: this.fb.nonNullable.control('', { validators: [Validators.required] }),
      count: this.fb.nonNullable.control(0, { validators: [Validators.required, Validators.min(0)] }),
    });
    this.reqLaborArray.push(row);
  }

  removeLaborRequirementRow(index: number) {
    if (this.reqLaborArray.length > 1) this.reqLaborArray.removeAt(index);
  }

  // Product selection dialog
  openProductDialog(index: number) {
    const ref = this.dialog.open(WorkOrderProductDialogComponent, {
      width: '740px',
      maxWidth: '95vw',
      autoFocus: false,                 // avoids autofocus pushing layout
      restoreFocus: false,
      panelClass: 'product-dialog-panel'// custom panel class (optional)
    });

    ref.afterClosed().subscribe((p: Product | undefined) => {
      if (!p) return;
      const row = this.itemsArray.at(index);
      row.controls.productId.setValue(p.productId);
    });
  }

  // ===== Schedule =====
  scheduleWorkOrder() {
    if (this.woForm.invalid || this.itemsArray.length === 0) return;

    const plannedStart = this.woForm.controls.plannedStart.value;
    const plannedEnd = this.woForm.controls.plannedEnd.value;

    // Date-only guard
    const startTs = new Date(plannedStart + 'T00:00:00').getTime();
    const endTs = new Date(plannedEnd + 'T00:00:00').getTime();
    if (endTs < startTs) {
      this.showSnackbar('Planned end is before planned start', 'error');
      return;
    }

    // Build items
    const itemsValue: WorkOrderItemForm[] = this.itemsArray.controls.map(g => g.getRawValue());
    const cleanItems: WorkOrderItem[] = itemsValue
      .filter(it => !!it.productId && it.quantity > 0)
      .map(it => ({ productId: it.productId, quantity: it.quantity }));

    // Build requirements from dropdown arrays
    const machinesReq: ResourceRequirement[] = this.reqMachinesArray.controls
      .map(g => g.getRawValue())
      .filter(r => !!r.typeId && r.count > 0)
      .map(r => ({ typeId: r.typeId, count: Number(r.count) }));

    const laborReq: ResourceRequirement[] = this.reqLaborArray.controls
      .map(g => g.getRawValue())
      .filter(r => !!r.typeId && r.count > 0)
      .map(r => ({ typeId: r.typeId, count: Number(r.count) }));

    // Validate: type exists & requested ≤ available
    for (const r of machinesReq) {
      const mt = this.machineTypes().find(x => x.machineTypeId === r.typeId);
      if (!mt) {
        this.showSnackbar(`Machines: unknown type ${r.typeId}`, 'error');
        return;
      }
      if (r.count > mt.availableUnits) {
        this.showSnackbar(`Machines: requested > available for ${mt.name}`, 'error');
        return;
      }
    }

    for (const r of laborReq) {
      const lt = this.laborTypes().find(x => x.laborTypeId === r.typeId);
      if (!lt) {
        this.showSnackbar(`Labor: unknown type ${r.typeId}`, 'error');
        return;
      }
      if (r.count > lt.availableWorkers) {
        this.showSnackbar(`Labor: requested > available for ${lt.name}`, 'error');
        return;
      }
    }

    // Store WO
    const id = this.woService.schedule({
      items: cleanItems,
      plannedStart,
      plannedEnd,
      requiredMachines: machinesReq,
      requiredLabor: laborReq,
    });

    // ✅ Navigate to list **with snackbar state**
    this.router.navigate(['/workorders'], {
      state: {
        snackbar: {
          message: `Scheduled Work Order: ${id}`,
          type: 'success',
          duration: 3000,
        },
      },
    });
  }
}
