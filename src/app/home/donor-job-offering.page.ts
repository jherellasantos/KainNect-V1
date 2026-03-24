import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-donor-job-offering',
  standalone: true,
  imports: [FormsModule, IonicModule, RouterLink],
  templateUrl: './donor-job-offering.page.html',
  styleUrls: ['./donor-job-offering.page.scss'],
})
export class DonorJobOfferingPage {
  constructor(private router: Router) {}

  selectedJobType = 'Full-time';
  slots = 3;
  deadline = '';
  todayMin = new Date().toISOString().split('T')[0];
  jobTitle = '';
  dailyWage = '';
  description = '';
  workLocation = '';

  setJobType(type: string) {
    this.selectedJobType = type;
  }

  changeSlots(delta: number) {
    this.slots = Math.max(1, this.slots + delta);
  }

  postJob(event: Event) {
    event.preventDefault();

    const details = `${this.jobTitle || 'Untitled role'} - ${this.selectedJobType} - ${this.workLocation || 'No location'}`;
    const now = new Date().toLocaleString();

    const raw = localStorage.getItem('donorRecentPosts');
    let posts: Array<Record<string, string>> = [];
    if (raw) {
      try {
        posts = JSON.parse(raw) as Array<Record<string, string>>;
      } catch {
        posts = [];
      }
    }

    posts.unshift({
      type: 'job',
      title: 'Job Offering Posted',
      details,
      submittedAt: now,
    });

    localStorage.setItem('donorRecentPosts', JSON.stringify(posts.slice(0, 20)));
    localStorage.setItem('donorRecentPostsUpdated', Date.now().toString());
    this.router.navigate(['/donor-dashboard']);
  }
}
