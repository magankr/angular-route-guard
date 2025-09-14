import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  Router,
  RouterOutlet,
  RouterLink,
  RouterLinkActive,
} from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  imports: [RouterOutlet, CommonModule, RouterLink, RouterLinkActive],
})
export class App {
  name = 'Angular';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    this.auth.login();
    alert('Logged In');
    this.router.navigate(['contact']);
  }

  logout() {
    this.auth.logout();
    alert('Logged Out');
    this.router.navigate(['']);
  }

  goToAbout() {
    this.router.navigate(['']);
  }

  goToHelp() {
    this.router.navigate(['help']);
  }

  goToContact() {
    this.router.navigate(['contact']);
  }
}
