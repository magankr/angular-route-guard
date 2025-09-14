import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private loggedIn = false;

  login() {
    this.loggedIn = true;
    console.log('login', this.loggedIn);
  }
  logout() {
    this.loggedIn = false;
    console.log('logout', this.loggedIn);
  }

  isLoggedIn() {
    console.log('checking login status', this.loggedIn);

    return this.isLoggedIn;
  }
}
