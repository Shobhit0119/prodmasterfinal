import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common'; // includes NgIf, NgFor...
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterLink, RouterModule, RouterLinkActive } from "@angular/router";
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-sidenavbar',
  standalone: true,
  imports: [RouterLink, RouterModule, RouterLinkActive, MatIconModule, MatTooltipModule, CommonModule],
  templateUrl: './sidenavbar.html',
  styleUrls: ['./sidenavbar.css'],
})
export class Sidenavbar {
  private authService = inject(AuthService);

  // Compute items based on role
  sidenavbarItems = computed(() => {
    const role = this.authService.currentState.role;
    if (role === 'planner') {
      return [
        { heading: "Work Orders", link: '/planner/work-orders', icon: 'event_note' },
        { heading: "Product Master", link: '/planner/product-master', icon: 'inventory_2' },
        { heading: "Production Status", link: '/planner/production-status', icon: 'precision_manufacturing' },
        { heading: "Analytics", link: '/planner/analytics', icon: 'analytics' },
      ];
    } else if (role === 'admin') {
      return [
        { heading: "Quality Control", link: '/admin/quality-control', icon: 'fact_check' },
        { heading: "Analytics", link: '/admin/analytics', icon: 'analytics' },
      ];
    }
    return [];
  });

  designation = computed(() => {
    const role = this.authService.currentState.role;
    return role ? role.charAt(0).toUpperCase() + role.slice(1) : '';
  });

  isSidebarOpen = true;
  isCollapsed = false;

  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
  }
}
