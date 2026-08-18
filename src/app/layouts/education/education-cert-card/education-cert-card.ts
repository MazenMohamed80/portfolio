import { Component, Input } from '@angular/core';
import { IEdu } from '../../../core/models/education.mode';

@Component({
  selector: 'app-education-cert-card',
  imports: [],
  templateUrl: './education-cert-card.html',
  styleUrl: './education-cert-card.css',
})
export class EducationCertCard {
  @Input() educationCert!:IEdu
}
