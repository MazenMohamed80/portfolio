import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { IMe } from '../../../core/models/messages.model';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ɵInternalFormsSharedModule,
} from '@angular/forms';
import { MessageServices } from '../../../core/services/message-services';

@Component({
  selector: 'app-admin-messages-me-form',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-messages-me-form.html',
  styleUrl: './admin-messages-me-form.css',
})
export class AdminMessagesMeForm implements OnInit {
  constructor(
    private _meService: MessageServices,
    private _cdr: ChangeDetectorRef,
  ) {}
  @Input() me!: IMe;
  editMe: FormGroup = new FormGroup({
    email: new FormControl(''),
    phone: new FormControl(''),
    location: new FormControl(''),
    linkedinURL: new FormControl(''),
  });
  message: string | null = null;
  updateMe() {
    this._meService.updateMe(this.editMe.value).subscribe((data) => {
      console.log(data);
      this.message = 'Updated Successfully';
      this._cdr.detectChanges()
    });
  }
  ngOnInit(): void {
    this._meService.getMe().subscribe((data) => {
      console.log(data);
      this.me = data as IMe;
      console.log(this.me);
      this.editMe.patchValue({
        email: this.me.email,
        phone: this.me.phone,
        location: this.me.location,
        linkedinURL: this.me.linkedinURL,
      });
    });
  }
}
