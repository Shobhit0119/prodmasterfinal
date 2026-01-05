//Handles complete search logic

//Takes product from product service

/*uses addProduct and set productstate functions 
from product Service*/

import { Injectable, computed, signal,effect} from '@angular/core';
import { ProductService } from './product-service';
import { Product } from '../models';
import { matches, SearchMode } from './product-search.util'

@Injectable({
  providedIn: 'root',
})
export class ProductStoreService {
  
// raw products from backend/service
  private _products = signal<Product[]>([]);

  // UI state
  showAddForm = signal(false);
  showBomAddForm = signal(false);
  showInactive = signal(false);
  searchQuery = signal('');
  searchMode = signal<SearchMode>('all');

  // Derived state
  visibleProducts = computed(() => {
    const items = this._products();
    const q = this.searchQuery().trim().toLowerCase();
    const mode = this.searchMode();
    const base = this.showInactive() ? items : items.filter(p => p.state === 'Active');
    return !q ? base : base.filter(p => matches(p, q, mode));
  });


  constructor(private productService: ProductService) {
    // const initial = this.productService.getProducts();
    // this._products.set(initial());
    effect(() => {
        // re-run whenever service signal changes
        this._products.set(this.productService.getProducts()());
      });
      }

  // --- Mutations ---
  addProduct(model: Omit<Product, 'productId'|'bomVersion'>) {
    const res = this.productService.addProduct(model);
    return res;
  }

  setProductState(id: string, state: 'Active' | 'Inactive') {
    const res = this.productService.setProductState(id, state);
    if (res.ok) {
      const refreshed = this.productService.getProducts();
      this._products.set(refreshed());
      
    }
    return res;
  }

  // --- UI helpers ---
  startAdd() { this.showAddForm.set(true); }
  cancelAdd() { this.showAddForm.set(false); }

  setSearchQuery(q: string) { this.searchQuery.set(q); }
  setSearchMode(m: SearchMode) { this.searchMode.set(m); }
  setShowInactive(val: boolean) { this.showInactive.set(val); }

}
