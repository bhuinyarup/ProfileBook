import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {
  fullName = '';
  username = '';
  email = '';
  password = '';
  confirmPassword = '';
  message = '';
  isSubmitting = false;

  constructor(private authService: AuthService, private router: Router) {}

  get passwordsMatch(): boolean {
    return !!this.password && this.password === this.confirmPassword;
  }

  register(form: NgForm) {
    if (form.invalid || !this.passwordsMatch || this.isSubmitting) {
      form.control.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.authService.register({
      fullName: this.fullName.trim(),
      username: this.username.trim(),
      email: this.email.trim(),
      password: this.password
    }).subscribe({
      next: (res) => {
        this.message = res;
        form.resetForm();
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.message = err.error || 'Registration failed';
        this.isSubmitting = false;
      }
    });
  }
}
