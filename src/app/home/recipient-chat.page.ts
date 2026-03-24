import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-recipient-chat',
  standalone: true,
  imports: [IonicModule, RouterLink],
  templateUrl: './recipient-chat.page.html',
  styleUrls: ['./recipient-chat.page.scss'],
})
export class RecipientChatPage {}
