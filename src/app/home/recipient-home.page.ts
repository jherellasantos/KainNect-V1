import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-recipient-home',
  standalone: true,
  imports: [IonicModule, RouterLink],
  templateUrl: './recipient-home.page.html',
  styleUrls: ['./recipient-home.page.scss'],
})
export class RecipientHomePage implements OnInit {
  displayName = 'Recipient';
  findJobsRoute = '/recipient-resume';

  ngOnInit() {
    this.refreshViewState();
  }

  ionViewWillEnter() {
    this.refreshViewState();
  }

  private refreshViewState() {
    this.resolveFindJobsRoute();

    const raw =
      localStorage.getItem('recipientCurrentProfile') ??
      localStorage.getItem('recipientProfile');
    if (!raw) {
      return;
    }

    try {
      const parsed = JSON.parse(raw) as { firstName?: string; lastName?: string };
      const firstName = (parsed.firstName ?? '').trim();
      const lastName = (parsed.lastName ?? '').trim();
      const fullName = `${firstName} ${lastName}`.trim();
      const looksLikeEmail = (value: string) => value.includes('@');

      if (fullName && !looksLikeEmail(fullName)) {
        this.displayName = fullName;
      } else if (firstName && !looksLikeEmail(firstName)) {
        this.displayName = firstName;
      } else {
        this.displayName = 'Recipient';
      }
    } catch {
      // Keep fallback display name if storage data is malformed.
    }
  }

  private resolveFindJobsRoute() {
    const completedFlag = localStorage.getItem('recipientResumeCompleted') === 'true';
    const rawResume = localStorage.getItem('recipientResume');
    if (!rawResume && !completedFlag) {
      this.findJobsRoute = '/recipient-resume';
      return;
    }

    if (completedFlag) {
      this.findJobsRoute = '/recipient-find-jobs';
      return;
    }

    try {
      const resume = JSON.parse(rawResume ?? '{}') as {
        jobType?: string;
        skills?: string;
        roles?: string[];
        foodExperience?: string;
        workExperience?: string;
      };
      const hasResume =
        Boolean((resume.jobType ?? '').toString().trim()) ||
        Boolean((resume.skills ?? '').toString().trim()) ||
        Boolean((resume.foodExperience ?? '').toString().trim()) ||
        Boolean((resume.workExperience ?? '').toString().trim()) ||
        (Array.isArray(resume.roles) && resume.roles.length > 0);
      this.findJobsRoute = hasResume ? '/recipient-find-jobs' : '/recipient-resume';
    } catch {
      this.findJobsRoute = '/recipient-resume';
    }
  }
}
