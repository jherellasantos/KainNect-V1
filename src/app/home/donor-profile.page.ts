import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterLink } from '@angular/router';

type DonorProfile = {
  companyName: string;
  industry: string;
  companySize: string;
  address: string;
  assistType: string;
  contactPerson: string;
  phone: string;
  email: string;
  status: string;
};

@Component({
  selector: 'app-donor-profile',
  standalone: true,
  imports: [IonicModule, RouterLink],
  templateUrl: './donor-profile.page.html',
  styleUrls: ['./donor-profile.page.scss'],
})
export class DonorProfilePage implements OnInit {
  profile: DonorProfile = {
    companyName: 'Donor Account',
    industry: 'N/A',
    companySize: 'N/A',
    address: 'N/A',
    assistType: 'N/A',
    contactPerson: 'Donor',
    phone: 'N/A',
    email: 'N/A',
    status: 'Verified',
  };

  ngOnInit() {
    const raw =
      localStorage.getItem('donorCurrentProfile') ??
      localStorage.getItem('donorProfile');
    if (!raw) {
      return;
    }

    try {
      const parsed = JSON.parse(raw) as Partial<DonorProfile> &
        Record<string, unknown>;
      this.profile = {
        ...this.profile,
        ...parsed,
        address: (parsed.address ?? parsed['location'] ?? this.profile.address).toString(),
        assistType: (
          parsed.assistType ??
          parsed['offeringAssistance'] ??
          this.profile.assistType
        ).toString(),
        contactPerson: (
          parsed.contactPerson ??
          parsed['contact'] ??
          this.profile.contactPerson
        ).toString(),
      };
    } catch {
      // Keep fallback values if local storage data is malformed.
    }
  }

  get initials(): string {
    const words = (this.profile.companyName || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    if (words.length === 0) {
      return 'DP';
    }

    const first = words[0]?.charAt(0) ?? '';
    const second = words.length > 1 ? words[1].charAt(0) : '';
    return `${first}${second}`.toUpperCase();
  }
}
