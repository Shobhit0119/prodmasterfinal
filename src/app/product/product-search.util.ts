
import { Product } from "../models";
export type SearchMode = 'all' | 'id' | 'name' | 'category';

export function matches(p: Product, q: string, mode: SearchMode): boolean {
  const id = (p.productId ?? '').toLowerCase();
  const name = (p.name ?? '').toLowerCase();
  const category = (p.category ?? '').toLowerCase();
  switch (mode) {
    case 'id': return id.includes(q);
    case 'name': return name.includes(q);
    case 'category': return category.includes(q);
    default: return id.includes(q) || name.includes(q) || category.includes(q);
  }
}
