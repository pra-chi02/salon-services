import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private authStatus = new BehaviorSubject<boolean>(this.isLoggedIn());

  // 🔥 SIGNUP
  signup(username: string, password: string): boolean {

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    const userExists = users.find((u: any) => u.username === username);

    if (userExists) {
      return false;
    }

    users.push({ username, password });
    localStorage.setItem('users', JSON.stringify(users));

    return true;
  }

  // 🔥 LOGIN
  login(username: string, password: string): boolean {

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    const user = users.find(
      (u: any) => u.username === username && u.password === password
    );

    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
      this.authStatus.next(true);
      return true;
    }

    return false;
  }

  // 🔥 LOGOUT
  logout() {
    localStorage.removeItem('user');
    this.authStatus.next(false);
  }

  // 🔥 CHECK LOGIN
  isLoggedIn(): boolean {
    return !!localStorage.getItem('user'); // ✅ cleaner
  }

  // 🔥 OBSERVABLE
  getAuthStatus() {
    return this.authStatus.asObservable();
  }

  // 🔥 GET CURRENT USER (NEW)
  getUser() {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
}
}