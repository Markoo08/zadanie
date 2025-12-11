import { Injectable, signal, computed } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
import { firstValueFrom } from 'rxjs';

export interface GitHubUser {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  name: string | null;
  company: string | null;
  blog: string | null;
  location: string | null;
  bio: string | null;
  twitter_username: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
  updated_at: string;
  private: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private accessToken = signal<string | null>(null);
  private currentUser = signal<GitHubUser | null>(null);

  isLoggedIn = computed(() => !!this.accessToken() && !!this.currentUser());
  user = computed(() => this.currentUser());
  token = computed(() => this.accessToken());

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    const token = localStorage.getItem('github_token');
    const user = localStorage.getItem('github_user');

    if (token) {
      this.accessToken.set(token);
    }
    if (user) {
      try {
        this.currentUser.set(JSON.parse(user));
      } catch {
        this.currentUser.set(null);
      }
    }
  }

  login(): void {
    const scope = 'read:user repo';
    const authUrl = `https://github.com/login/oauth/authorize?client_id=${environment.github.clientId}&redirect_uri=${encodeURIComponent(environment.github.redirectUri)}&scope=${encodeURIComponent(scope)}`;
    window.location.href = authUrl;
  }

  async handleCallback(code: string): Promise<boolean> {
    try {
      // Exchange code for token via backend
      const response = await firstValueFrom(
        this.http.post<{ access_token?: string; error?: string }>('http://localhost:3000/api/auth/github', { code })
      );

      if (response.access_token) {
        return this.authenticateWithToken(response.access_token);
      }

      console.error('OAuth error:', response.error);
      return false;
    } catch (error) {
      console.error('Auth callback error:', error);
      return false;
    }
  }

  async authenticateWithToken(token: string): Promise<boolean> {
    try {
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`
      });

      const user = await firstValueFrom(
        this.http.get<GitHubUser>('https://api.github.com/user', { headers })
      );

      if (user) {
        this.accessToken.set(token);
        this.currentUser.set(user);
        localStorage.setItem('github_token', token);
        localStorage.setItem('github_user', JSON.stringify(user));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Authentication error:', error);
      return false;
    }
  }

  logout(): void {
    this.accessToken.set(null);
    this.currentUser.set(null);
    localStorage.removeItem('github_token');
    localStorage.removeItem('github_user');
    this.router.navigate(['/']);
  }

  getAuthHeaders(): HttpHeaders {
    const token = this.accessToken();
    if (token) {
      return new HttpHeaders({
        'Authorization': `Bearer ${token}`
      });
    }
    return new HttpHeaders();
  }

  async getUserRepos(limit: number = 10): Promise<GitHubRepo[]> {
    const token = this.accessToken();
    if (!token) return [];

    try {
      const headers = this.getAuthHeaders();
      const repos = await firstValueFrom(
        this.http.get<GitHubRepo[]>(
          `https://api.github.com/user/repos?sort=updated&per_page=${limit}&type=all`,
          { headers }
        )
      );
      return repos || [];
    } catch (error) {
      console.error('Error fetching repos:', error);
      return [];
    }
  }
}
