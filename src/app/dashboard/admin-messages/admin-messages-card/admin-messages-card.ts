import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { IMessage } from '../../../core/models/messages.model';
import { MessageServices } from '../../../core/services/message-services';

@Component({
  selector: 'app-admin-messages-card',
  imports: [],
  templateUrl: './admin-messages-card.html',
  styleUrl: './admin-messages-card.css',
})
export class AdminMessagesCard {
  constructor(
    private _messageSerivce: MessageServices,
    private _cdr: ChangeDetectorRef,
  ) {}
  @Input() message!: IMessage;
  notification: string | null = null;
  deleteMessage() {
    this._messageSerivce.deleteMessage(this.message._id).subscribe((data) => {
      console.log(data);
      this.notification = 'Deleted Successfully';
      this._cdr.detectChanges();
    });
  }
  changeRead() {
    this._messageSerivce.updateRead(this.message._id).subscribe((data) => {
      console.log(data);
      this.notification = 'Read Successfully';
      this._cdr.detectChanges();
    });
  }
}
