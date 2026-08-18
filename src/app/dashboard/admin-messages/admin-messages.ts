import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AdminMessagesMeForm } from './admin-messages-me-form/admin-messages-me-form';
import { AdminMessagesCard } from './admin-messages-card/admin-messages-card';
import { IMessage } from '../../core/models/messages.model';
import { MessageServices } from '../../core/services/message-services';

@Component({
  selector: 'app-admin-messages',
  imports: [AdminMessagesMeForm, AdminMessagesCard],
  templateUrl: './admin-messages.html',
  styleUrl: './admin-messages.css',
})
export class AdminMessages implements OnInit {
  constructor(
    private _messageServices: MessageServices,
    private _cdr: ChangeDetectorRef,
  ) {}
  messages!: IMessage[];
  
  ngOnInit(): void {
    this._messageServices.getMessages().subscribe((data) => {
      this.messages = data as IMessage[];
      this._cdr.detectChanges();
    });
  }
}
