import { ChangeDetectorRef, Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MessageServices } from '../../../core/services/message-services';

@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.css',
})
export class ContactForm {
  sendMessage: FormGroup = new FormGroup({
    name: new FormControl(''),
    email: new FormControl(''),
    subject: new FormControl(''),
    message: new FormControl(''),
  });
  constructor(
    private _messageService: MessageServices,
    private _cdr: ChangeDetectorRef,
  ) {}
  notification: string | null = null;
  message() {
    this._messageService.sendMessage(this.sendMessage.value).subscribe((data) => {
      this.notification = 'Sent Successfully';
      this._cdr.detectChanges();
    });
  }
}
