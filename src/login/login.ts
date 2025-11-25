import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  showPassword: boolean = false;
  private router = inject(Router);

  onLogin(): void {
    console.log('Login attempted', { email: this.email, password: this.password });
    // Add your login logic here
  }

  onMicrosoftLogin(): void {
    console.log('Microsoft login attempted');
    // Add your Microsoft OAuth logic here
        this.router.navigate(['/dashboard']);

  }

  onForgotPassword(): void {
    console.log('Forgot password clicked');
    // Add your forgot password logic here
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }
}