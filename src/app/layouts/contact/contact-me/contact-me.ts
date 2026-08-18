import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { MessageServices } from '../../../core/services/message-services';
import { IMe } from '../../../core/models/messages.model';

@Component({
  selector: 'app-contact-me',
  imports: [],
  templateUrl: './contact-me.html',
  styleUrl: './contact-me.css',
})
export class ContactMe implements OnInit {
  constructor(
    private _messageService: MessageServices,
    private _cdr: ChangeDetectorRef,
  ) {}
  @Input() Me!: IMe;
  ngOnInit(): void {
    this._messageService.getMe().subscribe((data) => {
      this.Me = data as IMe;
      console.log(data);
      this._cdr.detectChanges();
    });
  }
}
