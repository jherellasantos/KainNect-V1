import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterLink } from '@angular/router';

type RecipientProfile = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  helpType: string;
  familyCount: number;
  status: string;
  memberSince: string;
};

type RecipientResume = {
  jobType?: string;
  roles?: string[];
  skills?: string;
  foodExperience?: string;
  workExperience?: string;
};

@Component({
  selector: 'app-recipient-profile',
  standalone: true,
  imports: [IonicModule, RouterLink],
  templateUrl: './recipient-profile.page.html',
  styleUrls: ['./recipient-profile.page.scss'],
})
export class RecipientProfilePage implements OnInit {
  profile: RecipientProfile = {
    firstName: 'Juan',
    lastName: 'Dela Cruz',
    phone: 'N/A',
    email: 'N/A',
    address: 'Sampaloc, Manila',
    helpType: 'Food',
    familyCount: 1,
    status: 'Verified',
    memberSince: 'Jan 2024',
  };
  resume: RecipientResume | null = null;

  ngOnInit() {
    const raw =
      localStorage.getItem('recipientCurrentProfile') ??
      localStorage.getItem('recipientProfile');
    if (!raw) {
      return;
    }

    try {
      const parsed = JSON.parse(raw) as Partial<RecipientProfile>;
      this.profile = {
        ...this.profile,
        ...parsed,
      };
    } catch {
      // Ignore malformed stored data and keep fallback values.
    }

    const resumeRaw = localStorage.getItem('recipientResume');
    if (!resumeRaw) {
      return;
    }

    try {
      this.resume = JSON.parse(resumeRaw) as RecipientResume;
    } catch {
      this.resume = null;
    }
  }

  get fullName(): string {
    return `${this.profile.firstName} ${this.profile.lastName}`.trim();
  }

  get initials(): string {
    const first = this.profile.firstName?.charAt(0) ?? '';
    const last = this.profile.lastName?.charAt(0) ?? '';
    return `${first}${last}`.toUpperCase() || 'RP';
  }
}
