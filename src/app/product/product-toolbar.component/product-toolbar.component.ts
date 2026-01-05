
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { SearchMode } from '../product-search.util';
import { Product } from '../../models';
import { Button } from "../../components/button/button";

@Component({
  selector: 'app-product-toolbar',
  standalone: true,
  templateUrl: './product-toolbar.component.html',
  styleUrls: ['./product-toolbar.component.css'],
  imports: [Button],
})
export class ProductToolbarComponent {
  @Input() searchQuery = '';
  @Input() searchMode: SearchMode = 'all';
  @Input() showInactive = false;
  @Input() suggestions: Product[] = [];

  @Output() searchQueryChange = new EventEmitter<string>();
  @Output() searchModeChange = new EventEmitter<SearchMode>();
  @Output() showInactiveChange = new EventEmitter<boolean>();
  @Output() clear = new EventEmitter<void>();
  @Output() addClick = new EventEmitter<void>();

  onQueryInput(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchQueryChange.emit(input.value);
  }

  onModeChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    const mode = select.value;
    if (mode === 'id' || mode === 'name' || mode === 'all' || mode === 'category') {
      this.searchModeChange.emit(mode as SearchMode);
    }
  }

  onShowInactiveChange(event: Event) {
    const checkbox = event.target as HTMLInputElement;
    this.showInactiveChange.emit(checkbox.checked);
  }

   onClear() {
    this.clear.emit();
  }

  onAdd() {
    this.addClick.emit();
  }
}