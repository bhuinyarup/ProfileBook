import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {
  fullName = '';
  username = '';
  email = '';
  password = '';
  role = 'User';
  message = '';

  constructor(private authService: AuthService) {}

  register() {
    this.authService.register({
      fullName: this.fullName,
      username: this.username,
      email: this.email,
      password: this.password,
      role: this.role
    }).subscribe({
      next: (res: any) => {
        this.message = res;
      },
      error: (err) => {
        this.message = err.error || 'Registration failed';
      }
    });
  }
}
