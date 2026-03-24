import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { Subscription, filter } from 'rxjs';

type DonorSubmission = {
  type: 'food' | 'job';
  title: string;
  details: string;
  submittedAt: string;
};

@Component({
  selector: 'app-donor-dashboard',
  standalone: true,
  imports: [CommonModule, IonicModule, RouterLink],
  templateUrl: './donor-dashboard.page.html',
  styleUrls: ['./donor-dashboard.page.scss'],
})
export class DonorDashboardPage implements OnInit, OnDestroy {
  recentSubmissions: DonorSubmission[] = [];
  private routeSub?: Subscription;

  constructor(private router: Router) {}

  ngOnInit() {
    this.loadRecentSubmissions();
    this.routeSub = this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event) => {
        const nav = event as NavigationEnd;
        if (nav.urlAfterRedirects.includes('/donor-dashboard')) {
          this.loadRecentSubmissions();
        }
      });
  }

  ngOnDestroy() {
    this.routeSub?.unsubscribe();
  }

  private loadRecentSubmissions() {
    const raw = localStorage.getItem('donorRecentPosts');
    if (!raw) {
      this.recentSubmissions = [];
      return;
    }

    try {
      const parsed = JSON.parse(raw) as DonorSubmission[];
      this.recentSubmissions = Array.isArray(parsed) ? parsed : [];
    } catch {
      this.recentSubmissions = [];
    }
  }
}
