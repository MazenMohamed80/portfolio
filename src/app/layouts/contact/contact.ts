import { Component } from '@angular/core';
import { ContactForm } from "./contact-form/contact-form";
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ContactMe } from "./contact-me/contact-me";

@Component({
  selector: 'app-contact',
  imports: [ContactForm, ContactMe],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

}
