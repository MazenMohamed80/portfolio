import { ChangeDetectorRef, Component } from '@angular/core';
import { AdminHeader } from './shared/admin-header/admin-header';
import { RouterOutlet } from '@angular/router';
import { MessageServices } from '../core/services/message-services';
import { IMessage } from '../core/models/messages.model';

@Component({
  selector: 'app-dashboard',
  imports: [AdminHeader],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  constructor(
    private _messages: MessageServices,
    private _cdr: ChangeDetectorRef,
  ) {}
  messages!: IMessage[];
  unreadNo: number = 0;
  ngOnInit(): void {
    this._messages.getMessages().subscribe((data) => {
      console.log(data);
      this.unreadNo = data.filter((el) => !el.read && !el.isMe).length;
      this._cdr.detectChanges();
    });
  }
}
