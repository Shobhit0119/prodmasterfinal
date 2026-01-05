import { Component, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common'; // NgIf, etc.
import { AuthService } from '../services/auth.service';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector: 'app-profile-dropdown',
    standalone: true,
    imports: [CommonModule, MatIconModule],
    template: `
    <div class="profile-container" (click)="toggleDropdown()">
      <div class="avatar">
        {{ initial() }}
      </div>
      <div class="info">
        <span class="name">{{ name() }}</span>
        <mat-icon class="arrow">arrow_drop_down</mat-icon>
      </div>

      <div class="dropdown-menu" *ngIf="isOpen()">
        <button (click)="logout()">
          <mat-icon>logout</mat-icon>
          Logout
        </button>
      </div>
    </div>
    <!-- Simple backdrop for clicking outside -->
    <div class="backdrop" *ngIf="isOpen()" (click)="isOpen.set(false); $event.stopPropagation()"></div>
  `,
    styles: [`
    .profile-container {
      position: relative;
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      padding: 5px 10px;
      border-radius: 20px;
      transition: background 0.2s;
      z-index: 1002;
    }
    .profile-container:hover {
      background-color: rgba(0,0,0,0.05);
    }
    .avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: #007bff;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 14px;
    }
    .info {
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .name {
      font-weight: 500;
      color: #333;
    }
    .arrow {
      color: #666;
    }
    .dropdown-menu {
      position: absolute;
      top: 100%;
      right: 0;
      margin-top: 5px;
      background: white;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      min-width: 150px;
      overflow: hidden;
      animation: fadeIn 0.2s ease;
    }
    .dropdown-menu button {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      padding: 12px 16px;
      border: none;
      background: none;
      text-align: left;
      cursor: pointer;
      color: #333;
      font-size: 14px;
    }
    .dropdown-menu button:hover {
      background: #f5f5f5;
      color: #d9534f;
    }
    .backdrop {
      position: fixed;
      top: 0; 
      left: 0;
      width: 100vw;
      height: 100vh;
      z-index: 1001;
      cursor: default;
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(-5px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class ProfileDropdownComponent {
    private authService = inject(AuthService);
    isOpen = signal(false);

    name = computed(() => {
        const role = this.authService.currentState.role;
        return role === 'admin' ? 'Administrator' : 'Production Planner';
    });

    initial = computed(() => {
        return this.name().charAt(0);
    });

    toggleDropdown() {
        this.isOpen.update(v => !v);
    }

    logout() {
        this.authService.logout();
    }
}
