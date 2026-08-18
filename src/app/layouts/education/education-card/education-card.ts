import { Component, Input } from '@angular/core';
import { IEdu } from '../../../core/models/education.mode';

@Component({
  selector: 'app-education-card',
  imports: [],
  templateUrl: './education-card.html',
  styleUrl: './education-card.css',
})
export class EducationCard {
  @Input() education!:IEdu;
}
