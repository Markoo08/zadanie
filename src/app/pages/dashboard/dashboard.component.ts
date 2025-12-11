import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService, GitHubRepo } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  repos = signal<GitHubRepo[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor(public authService: AuthService) {}

  async ngOnInit(): Promise<void> {
    await this.loadRepos();
  }

  async loadRepos(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const repos = await this.authService.getUserRepos(10);
      this.repos.set(repos);
    } catch (err) {
      this.error.set('Failed to load repositories');
      console.error('Error loading repos:', err);
    } finally {
      this.loading.set(false);
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  getLanguageColor(language: string | null): string {
    const colors: Record<string, string> = {
      'JavaScript': '#f1e05a',
      'TypeScript': '#3178c6',
      'Python': '#3572A5',
      'Java': '#b07219',
      'C++': '#f34b7d',
      'C#': '#178600',
      'C': '#555555',
      'Go': '#00ADD8',
      'Rust': '#dea584',
      'Ruby': '#701516',
      'PHP': '#4F5D95',
      'Swift': '#F05138',
      'Kotlin': '#A97BFF',
      'Dart': '#00B4AB',
      'HTML': '#e34c26',
      'CSS': '#563d7c',
      'SCSS': '#c6538c',
      'Shell': '#89e051',
      'Vue': '#41b883',
      'Svelte': '#ff3e00'
    };
    return colors[language || ''] || '#858585';
  }
}
