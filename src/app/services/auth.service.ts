import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';

export interface AuthState {
    isAuthenticated: boolean;
    role: 'planner' | 'admin' | null;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private router = inject(Router);

    // Initial mock state loaded from localStorage if available
    private initialState: AuthState = (() => {
        const stored = localStorage.getItem('prodmaster_auth');
        try {
            return stored ? JSON.parse(stored) : { isAuthenticated: false, role: null };
        } catch {
            return { isAuthenticated: false, role: null };
        }
    })();

    private authStateSubject = new BehaviorSubject<AuthState>(this.initialState);
    authState$ = this.authStateSubject.asObservable();

    login(creds: { username: string, password: string }): boolean {
        const { username, password } = creds;
        let role: 'planner' | 'admin' | null = null;

        if (username === 'planner' && password === 'planner123') { // Updated mock creds
            role = 'planner';
        } else if (username === 'admin' && password === 'admin123') {
            role = 'admin';
        } else if (username === 'planner@prodmaster.com' && password === 'planner123') { // Support email format too
            role = 'planner';
        } else if (username === 'admin@prodmaster.com' && password === 'admin123') {
            role = 'admin';
        }

        if (role) {
            const newState: AuthState = { isAuthenticated: true, role };
            localStorage.setItem('prodmaster_auth', JSON.stringify(newState));
            this.authStateSubject.next(newState);
            return true;
        }
        return false;
    }

    logout() {
        localStorage.removeItem('prodmaster_auth');
        this.authStateSubject.next({ isAuthenticated: false, role: null });
        this.router.navigate(['/login']);
    }

    isAdmin(): Observable<boolean> {
        return this.authState$.pipe(map(state => state.isAuthenticated && state.role === 'admin'));
    }

    isPlanner(): Observable<boolean> {
        return this.authState$.pipe(map(state => state.isAuthenticated && state.role === 'planner'));
    }

    get currentState() {
        return this.authStateSubject.value;
    }
}
