import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {

  username = '';
  password = '';

  error = '';
  success = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  signup() {

    // 🔥 BASIC VALIDATION
    if (!this.username || !this.password) {
      this.error = 'All fields are required';
      this.success = '';
      return;
    }

    if (this.password.length < 4) {
      this.error = 'Password must be at least 4 characters';
      this.success = '';
      return;
    }

    // 🔥 CALL SERVICE
    const result = this.auth.signup(this.username, this.password);

    if (result) {
      this.success = 'Account created successfully!';
      this.error = '';

      // 🔥 AUTO REDIRECT
      setTimeout(() => {
        this.router.navigate(['/login']);
      }, 1200);

    } else {
      this.error = 'Username already exists';
      this.success = '';
    }
  }
}