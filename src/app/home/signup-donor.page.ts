import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-signup-donor',
  standalone: true,
  imports: [IonicModule, RouterLink],
  templateUrl: './signup-donor.page.html',
  styleUrls: ['./signup-donor.page.scss'],
})
export class SignupDonorPage {
  constructor(private router: Router) {}

  onSubmit(event: Event) {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const donorProfile = {
      role: 'donor',
      companyName: (formData.get('companyName') ?? '').toString(),
      industry: (formData.get('industry') ?? '').toString(),
      companySize: (formData.get('companySize') ?? '').toString(),
      address: (formData.get('address') ?? '').toString(),
      assistType: (formData.get('assistType') ?? '').toString(),
      location: (formData.get('address') ?? '').toString(),
      offeringAssistance: (formData.get('assistType') ?? '').toString(),
      contactPerson: (formData.get('contactPerson') ?? '').toString(),
      phone: (formData.get('phone') ?? '').toString(),
      email: (formData.get('email') ?? '').toString(),
      status: 'Verified',
      memberSince: new Date().toLocaleString('en-US', {
        month: 'short',
        year: 'numeric',
      }),
    };

    localStorage.setItem('donorProfile', JSON.stringify(donorProfile));
    localStorage.setItem('donorCurrentProfile', JSON.stringify(donorProfile));
    this.router.navigate(['/donor-dashboard']);
  }
}
