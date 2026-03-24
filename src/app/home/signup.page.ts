import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { IonicModule } from '@ionic/angular';

type RecipientSignupData = {
  lastName: string;
  firstName: string;
  phone: string;
  email: string;
  address: string;
  helpType: string;
  familyCount: number;
};

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, IonicModule, RouterLink],
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
})
export class SignupPage {
  count = 3;
  currentStep = 1;

  private step1Data: RecipientSignupData | null = null;

  constructor(private router: Router) {}

  decrementCount() {
    if (this.count > 1) {
      this.count--;
    }
  }

  incrementCount() {
    this.count++;
  }

  continueToStep2(event: Event) {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    this.step1Data = {
      lastName: (formData.get('lastName') ?? '').toString(),
      firstName: (formData.get('firstName') ?? '').toString(),
      phone: (formData.get('phone') ?? '').toString(),
      email: (formData.get('email') ?? '').toString(),
      address: (formData.get('address') ?? '').toString(),
      helpType: (formData.get('helpType') ?? '').toString(),
      familyCount: this.count,
    };

    this.currentStep = 2;
  }

  completeSignup(event: Event) {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const password = (formData.get('password') ?? '').toString();
    const rePassword = (formData.get('rePassword') ?? '').toString();

    if (password !== rePassword) {
      alert('Passwords do not match.');
      return;
    }

    const profileData = {
      ...(this.step1Data ?? {
        lastName: '',
        firstName: '',
        phone: '',
        email: '',
        address: '',
        helpType: '',
        familyCount: 1,
      }),
      status: 'Verified',
      memberSince: new Date().toLocaleString('en-US', {
        month: 'short',
        year: 'numeric',
      }),
    };

    localStorage.setItem('recipientProfile', JSON.stringify(profileData));
    localStorage.setItem('recipientCurrentProfile', JSON.stringify(profileData));
    console.log('Recipient registration complete:', profileData);
    this.router.navigate(['/recipient-dashboard']);
  }
}
