import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-donor-food-donation',
  standalone: true,
  imports: [FormsModule, IonicModule, RouterLink],
  templateUrl: './donor-food-donation.page.html',
  styleUrls: ['./donor-food-donation.page.scss'],
})
export class DonorFoodDonationPage {
  constructor(private router: Router) {}

  selectedFoodType = 'Cooked meals';
  quantity = 3;
  todayMin = new Date().toISOString().split('T')[0];
  pickupDate = '';
  pickupTime = '';
  description = '';
  expiry = '';
  pickupAddress = '';

  setFoodType(type: string) {
    this.selectedFoodType = type;
  }

  changeQty(delta: number) {
    this.quantity = Math.max(1, this.quantity + delta);
  }

  postDonation(event: Event) {
    event.preventDefault();

    const details = `${this.selectedFoodType} - Qty ${this.quantity} - ${this.pickupAddress || 'No address'}`;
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
      type: 'food',
      title: 'Food Donation Posted',
      details,
      submittedAt: now,
    });

    localStorage.setItem('donorRecentPosts', JSON.stringify(posts.slice(0, 20)));
    localStorage.setItem('donorRecentPostsUpdated', Date.now().toString());
    this.router.navigate(['/donor-dashboard']);
  }
}
