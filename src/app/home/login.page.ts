import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [IonicModule, RouterLink],
  templateUrl: './logIn.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage {
  constructor(private router: Router) {}

  login(event: Event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);
    const loginId = (formData.get('loginId') ?? '').toString().trim();
    const accountType = (formData.get('accountType') ?? 'recipient')
      .toString()
      .toLowerCase();
    const rawRecipient = localStorage.getItem('recipientProfile');
    const rawDonor = localStorage.getItem('donorProfile');
    const key = loginId.toLowerCase();

    const parseProfile = (raw: string | null) => {
      if (!raw) {
        return null;
      }
      try {
        return JSON.parse(raw) as Record<string, unknown>;
      } catch {
        return null;
      }
    };

    const matchesProfile = (raw: string | null) => {
      if (!raw) {
        return null;
      }
      try {
        const saved = JSON.parse(raw) as Record<string, unknown>;
        const savedEmail = (saved['email'] ?? '').toString().toLowerCase();
        const savedPhone = (saved['phone'] ?? '').toString().toLowerCase();
        if (!key || key === savedEmail || key === savedPhone) {
          return saved;
        }
      } catch {
        return null;
      }
      return null;
    };

    if (accountType === 'donor') {
      const donorBase: Record<string, unknown> = {
        role: 'donor',
        companyName: 'Donor Account',
        industry: 'N/A',
        companySize: 'N/A',
        assistType: 'N/A',
        contactPerson: loginId || 'Donor',
        phone: loginId,
        email: loginId,
        address: 'N/A',
        status: 'Verified',
        memberSince: new Date().toLocaleString('en-US', {
          month: 'short',
          year: 'numeric',
        }),
      };

      const matchedDonor = matchesProfile(rawDonor);
      const parsedDonor = parseProfile(rawDonor);
      const donorActiveProfile = matchedDonor
        ? { ...donorBase, ...matchedDonor }
        : parsedDonor
          ? { ...donorBase, ...parsedDonor }
          : donorBase;

      localStorage.setItem(
        'donorCurrentProfile',
        JSON.stringify(donorActiveProfile)
      );
      this.router.navigate(['/donor-dashboard']);
      return;
    }

    let activeProfile: Record<string, unknown> = {
      firstName: 'Recipient',
      lastName: '',
      phone: loginId,
      email: loginId,
      address: 'N/A',
      helpType: 'N/A',
      familyCount: 1,
      status: 'Verified',
      memberSince: new Date().toLocaleString('en-US', {
        month: 'short',
        year: 'numeric',
      }),
    };

    const matchedRecipient = matchesProfile(rawRecipient);
    if (matchedRecipient) {
      activeProfile = { ...activeProfile, ...matchedRecipient };
    } else if (rawRecipient) {
      try {
        const saved = JSON.parse(rawRecipient) as Record<string, unknown>;
        activeProfile = { ...activeProfile, ...saved };
      } catch {
        // Ignore malformed stored profile and keep fallback values.
      }
    } else {
      // No registered recipient profile yet; keep a generic display name.
      activeProfile = { ...activeProfile, firstName: 'Recipient', lastName: '' };
    }

    localStorage.setItem('recipientCurrentProfile', JSON.stringify(activeProfile));
    this.router.navigate(['/recipient-dashboard']);
  }
}
