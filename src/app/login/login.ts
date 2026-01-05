import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  email = '';
  password = '';
  remember = false;

  // Forgot password vars
  showForgotModal = false;
  forgotEmail = '';
  verificationStep = 0;
  generatedCode = '';

  private authService = inject(AuthService);
  private router = inject(Router);

  onLogin() {
    const success = this.authService.login({
      username: this.email,
      password: this.password
    });

    if (success) {
      // Redirect is handled by the caller usually, but here we can do it explicitly based on role
      const state = this.authService.currentState;
      if (state.role === 'admin') {
        this.router.navigate(['/admin']);
      } else if (state.role === 'planner') {
        this.router.navigate(['/planner']);
      }
    } else {
      alert('Invalid email or password. Try admin/admin123 or planner/planner123');
    }
  }

  // Preservation of existing forgot password logic
  openForgot() {
    this.showForgotModal = true;
    this.forgotEmail = '';
    this.verificationStep = 0;
    this.generatedCode = '';
  }

  closeForgot() {
    this.showForgotModal = false;
    this.forgotEmail = '';
    this.verificationStep = 0;
    this.generatedCode = '';
  }

  sendResetLink() {
    const e = (this.forgotEmail || '').trim().toLowerCase();
    if (e === 'admin@prodmaster.com' || e === 'planner@prodmaster.com') {
      alert('A reset link has been sent to your email.');
      this.generatedCode = '123456';
      this.verificationStep = 1;
    } else {
      alert('Email not found');
    }
  }

  startVerify() {
    this.verificationStep = 2;
  }

  verifyCode(code: string) {
    if (code === this.generatedCode) {
      alert('Password reset verified');
      this.closeForgot();
    } else {
      alert('Incorrect code');
    }
  }
}
