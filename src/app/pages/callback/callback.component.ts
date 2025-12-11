import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-callback',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="callback-container">
      <div class="callback-card">
        @if (error) {
          <div class="error">
            <h2>Authentication Failed</h2>
            <p>{{ error }}</p>
            <a routerLink="/login" class="back-link">Back to Login</a>
          </div>
        } @else {
          <div class="loading">
            <div class="spinner"></div>
            <p>Completing sign in...</p>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .callback-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: var(--spacing-300);
    }

    .callback-card {
      background-color: var(--bg-card);
      border-radius: var(--radius-16);
      padding: var(--spacing-500);
      box-shadow: var(--shadow);
      text-align: center;
      max-width: 400px;
      width: 100%;
    }

    .loading {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--spacing-200);
    }

    .spinner {
      width: 40px;
      height: 40px;
      border: 3px solid var(--bg-body);
      border-top-color: var(--blue-500);
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    .loading p {
      color: var(--text-secondary);
    }

    .error h2 {
      color: var(--red-500);
      margin-bottom: var(--spacing-200);
    }

    .error p {
      color: var(--text-secondary);
      margin-bottom: var(--spacing-300);
    }

    .back-link {
      color: var(--blue-500);
      font-weight: 700;
    }
  `]
})
export class CallbackComponent implements OnInit {
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {}

  async ngOnInit(): Promise<void> {
    const code = this.route.snapshot.queryParamMap.get('code');
    const errorParam = this.route.snapshot.queryParamMap.get('error');

    if (errorParam) {
      this.error = 'GitHub authorization was denied or failed.';
      return;
    }

    if (code) {
      const success = await this.authService.handleCallback(code);
      if (success) {
        this.router.navigate(['/dashboard']);
      } else {
        this.error = 'Failed to complete authentication. Please try again.';
      }
    } else {
      this.error = 'No authorization code received.';
    }
  }
}
