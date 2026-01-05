import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-production-tracking',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="page-container">
      <h2>Production Tracking Status</h2>
      <p>Monitor real-time production status here.</p>
    </div>
  `,
    styles: [`
    .page-container { padding: 20px; }
  `]
})
export class ProductionTrackingPage { }
