import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-manufacturing-analytics',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="page-container">
      <h2>Manufacturing Analytics</h2>
      <p>View manufacturing reports and analytics here.</p>
    </div>
  `,
    styles: [`
    .page-container { padding: 20px; }
  `]
})
export class ManufacturingAnalyticsPage { }
