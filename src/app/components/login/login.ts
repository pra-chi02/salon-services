import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule,RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'] // ✅ fixed
})
export class LoginComponent {

   username: string = '';
  password: string = '';
  error: boolean = false;

  constructor(private auth: AuthService, private router: Router) {}

  login() {

    if (this.auth.login(this.username, this.password)) {
      this.error = false;

      // ✅ Redirect after login
      this.router.navigate(['/booking']);

    } else {
      this.error = true;
    }

  }
}