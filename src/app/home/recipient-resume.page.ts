import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonicModule } from '@ionic/angular';

type RecipientProfile = {
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
  address?: string;
};

type RecipientResume = {
  jobType?: string;
  roles?: string[];
  skills?: string;
  foodExperience?: string;
  workExperience?: string;
};

@Component({
  selector: 'app-recipient-resume',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, RouterLink],
  templateUrl: './recipient-resume.page.html',
  styleUrls: ['./recipient-resume.page.scss'],
})
export class RecipientResumePage implements OnInit {
  step = 1;

  firstName = '';
  lastName = '';
  countryCode = '+63';
  phoneNumber = '';
  email = '';
  address = '';
  selectedJobType = '';
  selectedRoles: string[] = [];
  skills = '';
  foodExperience = '';
  workExperience = '';

  constructor(private router: Router) {}

  ngOnInit() {
    this.loadSavedData();
  }

  ionViewWillEnter() {
    this.step = 1;
    this.loadSavedData();
  }

  private loadSavedData() {
    const raw =
      localStorage.getItem('recipientCurrentProfile') ??
      localStorage.getItem('recipientProfile');
    if (raw) {
      try {
        const profile = JSON.parse(raw) as RecipientProfile;
        this.firstName = (profile.firstName ?? '').toString();
        this.lastName = (profile.lastName ?? '').toString();
        this.email = (profile.email ?? '').toString();
        this.address = (profile.address ?? '').toString();
        this.parsePhone((profile.phone ?? '').toString());
      } catch {
        // Keep empty defaults when stored data is malformed.
      }
    }

    const savedResume = localStorage.getItem('recipientResume');
    if (!savedResume) {
      return;
    }

    try {
      const resume = JSON.parse(savedResume) as RecipientResume;
      this.selectedJobType = (resume.jobType ?? '').toString();
      this.selectedRoles = Array.isArray(resume.roles)
        ? resume.roles.map((role) => role.toString())
        : [];
      this.skills = (resume.skills ?? '').toString();
      this.foodExperience = (resume.foodExperience ?? '').toString();
      this.workExperience = (resume.workExperience ?? '').toString();
    } catch {
      // Ignore malformed saved resume data.
    }
  }

  continueToStep2(event: Event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    this.selectedJobType = (formData.get('jobType') ?? '').toString();
    this.selectedRoles = Array.from(
      form.querySelectorAll<HTMLInputElement>('input[name="roles"]:checked')
    ).map((item) => item.value);

    this.step = 2;
  }

  backToStep1() {
    this.step = 1;
  }

  toggleRole(role: string, checked: boolean) {
    if (checked && !this.selectedRoles.includes(role)) {
      this.selectedRoles = [...this.selectedRoles, role];
      return;
    }

    if (!checked) {
      this.selectedRoles = this.selectedRoles.filter((item) => item !== role);
    }
  }

  match(event: Event) {
    event.preventDefault();

    const resumeData = {
      firstName: this.firstName,
      lastName: this.lastName,
      phoneNumber: `${this.countryCode} ${this.phoneNumber}`.trim(),
      email: this.email,
      address: this.address,
      jobType: this.selectedJobType,
      roles: this.selectedRoles,
      skills: this.skills,
      foodExperience: this.foodExperience,
      workExperience: this.workExperience,
    };

    localStorage.setItem('recipientResume', JSON.stringify(resumeData));
    localStorage.setItem('recipientResumeCompleted', 'true');
    this.router.navigate(['/recipient-find-jobs']);
  }

  private parsePhone(raw: string) {
    const value = raw.trim();
    if (!value) {
      return;
    }
    if (value.startsWith('+')) {
      const parts = value.split(/\s+/);
      this.countryCode = parts[0] || '+63';
      this.phoneNumber = parts.slice(1).join('');
      return;
    }
    this.phoneNumber = value;
  }
}
