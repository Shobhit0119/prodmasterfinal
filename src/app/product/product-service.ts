
import { Injectable, Signal, signal } from '@angular/core';
import { Product } from '../models';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly _products = signal<Product[]>(
    [
      { productId: '01', name: 'Laptop Pro 15', category: 'Electronics', state: 'Active' },
      { productId: '02', name: 'Laptop Air 13', category: 'Electronics', state: 'Inactive' },
      { productId: '03', name: 'Gaming Mouse X', category: 'Accessories', state: 'Active' },
      { productId: '04', name: 'Mechanical Keyboard', category: 'Accessories', state: 'Active' },
      { productId: '05', name: 'Smartphone Z Ultra', category: 'Electronics', state: 'Inactive' },
      { productId: '06', name: 'Smartphone Z Mini', category: 'Electronics', state: 'Active' },
      { productId: '07', name: 'Wireless Earbuds', category: 'Audio', state: 'Active' },
      { productId: '08', name: 'Noise Cancelling Headphones', category: 'Audio', state: 'Inactive' },
      { productId: '09', name: '4K LED TV', category: 'Home Appliances', state: 'Active' },
      { productId: '10', name: 'Smart Refrigerator', category: 'Home Appliances', state: 'Inactive' },
      { productId: '11', name: 'Air Conditioner Split', category: 'Home Appliances', state: 'Active' },
      { productId: '12', name: 'Microwave Oven', category: 'Home Appliances', state: 'Active' },
      { productId: '13', name: 'Gaming Console X', category: 'Electronics', state: 'Inactive' },
      { productId: '14', name: 'Smartwatch Series 5', category: 'Wearables', state: 'Active' },
      { productId: '15', name: 'Fitness Tracker', category: 'Wearables', state: 'Inactive' },
      { productId: '16', name: 'Bluetooth Speaker', category: 'Audio', state: 'Active' },
      { productId: '17', name: 'Portable Charger 20000mAh', category: 'Accessories', state: 'Active' },
      { productId: '18', name: 'Drone Camera Pro', category: 'Electronics', state: 'Inactive' },
      { productId: '19', name: 'Action Camera 4K', category: 'Electronics', state: 'Active' },
      { productId: '20', name: 'VR Headset', category: 'Electronics', state: 'Inactive' },
      { productId: '21', name: 'Smart Home Hub', category: 'Home Automation', state: 'Active' },
      { productId: '22', name: 'Smart Light Bulb', category: 'Home Automation', state: 'Active' },
      { productId: '23', name: 'Robot Vacuum Cleaner', category: 'Home Appliances', state: 'Inactive' },
      { productId: '24', name: 'Electric Kettle', category: 'Home Appliances', state: 'Active' },
      { productId: '25', name: 'Induction Cooktop', category: 'Home Appliances', state: 'Inactive' },
      { productId: '26', name: 'Gaming Chair', category: 'Furniture', state: 'Active' },
      { productId: '27', name: 'Office Desk', category: 'Furniture', state: 'Inactive' },
      { productId: '28', name: 'Ergonomic Monitor Stand', category: 'Accessories', state: 'Active' },
      { productId: '29', name: 'External Hard Drive 1TB', category: 'Storage', state: 'Active' },
      { productId: '30', name: 'SSD 512GB', category: 'Storage', state: 'Inactive' }
    ]
  );

  getProducts():Signal<Product[]> { return this._products; }

  getProductById(id: string): Product | undefined {
    return this._products().find(p => p.productId === id);
  }

  /** Create: add product (auto id, unique name check) */
  addProduct(
    input: Omit<Product, 'productId' | 'bomVersion'>
  ): { ok: boolean; message: string; productId?: string; product?: Product } {
    const list = this._products();

    const incomingName = input.name.trim().toLowerCase();
    const nameExists = list.some(p => p.name.trim().toLowerCase() === incomingName);
    if (nameExists) {
      return { ok: false, message: `Product name '${input.name}' already exists.` };
    }

    const nextId = this.getNextId(list);
    const newProduct: Product = { ...input, productId: nextId };

    this._products.update(arr => [...arr, newProduct]);

    // ✅ Return the new ID (and product) so callers can chain work, e.g., addBom(...)
    return {
      ok: true,
      message: `Product '${input.name}' added with ID ${nextId}.`,
      productId: nextId,
      product: newProduct,
    };
  }

  setProductState(productId: string, state: 'Active' | 'Inactive'): { ok: boolean; message: string } {
    const exists = this._products().some(p => p.productId === productId);
    if (!exists) return { ok: false, message: `Product '${productId}' not found.` };

    this._products.update(arr =>
      arr.map(p => (p.productId === productId ? { ...p, state } : p))
    );
    return { ok: true, message: `Product '${productId}' marked ${state}.` };
  }

  /** Internal: compute next numeric ID as string */
  private getNextId(list: Product[]): string {
    if (list.length === 0) return '1';
    const maxNum = list
      .map(p => Number.parseInt(p.productId))
      .reduce((a, b) => Math.max(a, b), 0);
    return String(maxNum + 1);
  }
}
