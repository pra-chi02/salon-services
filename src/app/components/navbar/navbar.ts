import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-navbar',
  standalone: true, // ✅ required
  imports: [RouterModule, CommonModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'] // ✅ fixed
})
export class Navbar implements OnInit {

  menuOpen = false;
  isLoggedIn = false;
  dropdownOpen = false;

  username = ''; // 🔥 NEW

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit() {
    this.auth.getAuthStatus().subscribe((status: boolean) => {
      this.isLoggedIn = status;

      if (status) {
        const user = this.auth.getUser();
        this.username = user?.username || '';
      } else {
        this.username = '';
      }
    });
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  handleBookingClick(event: Event) {
    if (!this.isLoggedIn) {
      event.preventDefault();
      this.router.navigate(['/login']);
    }
  }
  toggleDropdown() {
  this.dropdownOpen = !this.dropdownOpen;
}

  logout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}