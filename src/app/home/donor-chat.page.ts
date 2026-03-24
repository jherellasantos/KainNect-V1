import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-donor-chat',
  standalone: true,
  imports: [IonicModule, RouterLink],
  templateUrl: './donor-chat.page.html',
  styleUrls: ['./donor-chat.page.scss'],
})
export class DonorChatPage {}

