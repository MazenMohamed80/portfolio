import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MessageServices } from '../../../core/services/message-services';
import { IMessage } from '../../../core/models/messages.model';

@Component({
  selector: 'app-admin-header',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './admin-header.html',
  styleUrl: './admin-header.css',
})
export class AdminHeader{
  @Input() unreadNo: number = 0;
}
