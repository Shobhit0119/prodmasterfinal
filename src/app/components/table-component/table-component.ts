// import { CommonModule } from '@angular/common';
// import { Component, EventEmitter, Input, Output } from '@angular/core';
// import { MatTableModule } from '@angular/material/table';
// import { MatIconModule } from '@angular/material/icon';
// import { MatButtonModule } from '@angular/material/button';
// import { MatTooltipModule } from '@angular/material/tooltip';


// @Component({
//   selector: 'app-table-component',
//   imports: [MatTableModule, CommonModule, MatIconModule, MatButtonModule, MatTooltipModule],
//   templateUrl: './table-component.html',
//   styleUrl: './table-component.css',
// })
// export class TableComponent {

//   @Input() dataSource: any[] = [];
//   @Input() displayedColumns: string[] = [];
//   @Input() columnHeaders: { [key: string]: string } = {};
//   @Output() detailsClicked = new EventEmitter<any>();
//   @Input() actionsConfig: {
//   details?: { enabled: boolean; tooltip?: string };
//   activate?: { enabled: boolean; tooltip?: string };
//   deactivate?: { enabled: boolean; tooltip?: string };
//   edit?: { enabled: boolean; tooltip?: string };
// } = {};

//   @Output() editClicked = new EventEmitter<any>();

//   details(element: any) { this.detailsClicked.emit(element); }

//   setActive(element: any) {
//     console.log('Set Active clicked for', element);
//     element.state = 'Active';
//   }

//   setInactive(element: any) {
//     console.log('Set Inactive clicked for', element);
//     element.state = 'Inactive';
//   }

//   edit(element: any) {
//     this.editClicked.emit(element);
//   }

// }



import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-table-component',
  standalone: true,
  imports: [MatTableModule, CommonModule, MatIconModule, MatButtonModule, MatTooltipModule],
  templateUrl: './table-component.html',
  styleUrl: './table-component.css',
  changeDetection: ChangeDetectionStrategy.OnPush, // signals-friendly
})
export class TableComponent {
  @Input() dataSource: any[] = [];
  @Input() displayedColumns: string[] = [];
  @Input() columnHeaders: { [key: string]: string } = {};

  @Input() actionsConfig: {
    details?:   { enabled: boolean; tooltip?: string };
    activate?:  { enabled: boolean; tooltip?: string };
    deactivate?:{ enabled: boolean; tooltip?: string };
    edit?:      { enabled: boolean; tooltip?: string };
  } = {};

  @Output() detailsClicked = new EventEmitter<any>();
  @Output() activate = new EventEmitter<{ id: string; name: string }>();
  @Output() deactivate = new EventEmitter<{ id: string; name: string }>();
  @Output() editClicked = new EventEmitter<any>();

  details(element: any) { this.detailsClicked.emit(element); }

  // ⛔️ Do NOT mutate here. Emit to parent so store/service can update immutably.
  setActive(element: any)   { this.activate.emit({ id: element.productId, name: element.name }); }
  setInactive(element: any) { this.deactivate.emit({ id: element.productId, name: element.name }); }

  edit(element: any) { this.editClicked.emit(element); }
}
