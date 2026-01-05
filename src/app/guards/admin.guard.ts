import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    const { isAuthenticated, role } = authService.currentState;

    if (isAuthenticated && role === 'admin') {
        return true;
    }

    // If logged in as planner, redirect to planner
    if (isAuthenticated && role === 'planner') {
        router.navigate(['/planner']);
        return false;
    }

    // Otherwise login
    router.navigate(['/login']);
    return false;
};
