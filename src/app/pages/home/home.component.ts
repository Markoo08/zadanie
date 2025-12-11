import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface GitHubUser {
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

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  searchQuery = signal('');
  user = signal<GitHubUser | null>(null);
  loading = signal(false);
  error = signal<string | null>(null);

  joinedDate = computed(() => {
    const user = this.user();
    if (!user) return '';
    const date = new Date(user.created_at);
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  });

  constructor(private http: HttpClient) {
    // Load default user (octocat)
    this.searchUser('octocat');
  }

  onSearch(): void {
    const query = this.searchQuery().trim();
    if (query) {
      this.searchUser(query);
    }
  }

  searchUser(username: string): void {
    this.loading.set(true);
    this.error.set(null);

    this.http.get<GitHubUser>(`https://api.github.com/users/${username}`)
      .subscribe({
        next: (data) => {
          this.user.set(data);
          this.loading.set(false);
        },
        error: () => {
          this.error.set('No results');
          this.loading.set(false);
        }
      });
  }

  formatUrl(url: string | null): string {
    if (!url) return '';
    return url.replace(/^https?:\/\//, '');
  }
}
