import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    // Redirect if already logged in
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
    }
  }

  signInWithGitHub(): void {
    this.loading = true;
    this.authService.login();
  }

  // For development: direct token input
  async signInWithToken() {
    const token = prompt('Enter your GitHub Personal Access Token:');
    if (token) {
      this.loading = true;
      const success = await this.authService.authenticateWithToken(token);
      this.loading = false;
      if (success) {
        this.router.navigate(['/dashboard']);
      } else {
        alert('Invalid token. Please try again.');
      }
    }
  }
}
