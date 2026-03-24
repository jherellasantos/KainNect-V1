import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-recipient-match',
  standalone: true,
  imports: [IonicModule, RouterLink],
  templateUrl: './recipient-match.page.html',
  styleUrls: ['./recipient-match.page.scss'],
})
export class RecipientMatchPage {}
