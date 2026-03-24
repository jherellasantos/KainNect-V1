import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-recipient-find-food',
  standalone: true,
  imports: [IonicModule, RouterLink],
  templateUrl: './recipient-find-food.page.html',
  styleUrls: ['./recipient-find-food.page.scss'],
})
export class RecipientFindFoodPage {}
