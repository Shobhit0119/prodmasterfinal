
// import { Component, Input, Output, EventEmitter } from '@angular/core';
// import { Product } from '../../models';
// import { TableComponent } from "../../components/table-component/table-component";
// import { Router } from '@angular/router';


// @Component({
//   selector: 'app-product-list',
//   standalone: true,
//   imports: [TableComponent],
//   templateUrl: './product-list.component.html',
//   styleUrls: ['./product-list.component.css'],
// })
// export class ProductListComponent {
//   @Input() products: Product[] = [];

//   @Output() activate = new EventEmitter<{ id: string; name: string }>();
//   @Output() deactivate = new EventEmitter<{ id: string; name: string }>();
//   @Output() viewDetails = new EventEmitter<string>();

//   setActive(p: Product)    { this.activate.emit({ id: p.productId, name: p.name }); }
//   setInactive(p: Product)  { this.deactivate.emit({ id: p.productId, name: p.name }); }
//   details(p: Product)      { this.viewDetails.emit(p.productId); }

//   constructor(private router: Router) {}

//   goToDetails(product: Product) {
//   this.router.navigate(['/products', product.productId]);
// }

// }


import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../models';
import { TableComponent } from "../../components/table-component/table-component";
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [TableComponent],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css'],
})
export class ProductListComponent {
  @Input() products: Product[] = [];

  @Output() activate = new EventEmitter<{ id: string; name: string }>();
  @Output() deactivate = new EventEmitter<{ id: string; name: string }>();
  @Output() viewDetails = new EventEmitter<string>();

  constructor(private router: Router) {}

  // Accept the event shape from TableComponent and forward
  setActive(e: { id: string; name: string })   { this.activate.emit(e); }
  setInactive(e: { id: string; name: string }) { this.deactivate.emit(e); }

  // Details still receive a Product from the table
  goToDetails(product: Product) {
    this.router.navigate(['/products', product.productId]);
  }
}
