import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AdminEducationForm } from './admin-education-form/admin-education-form';
import { IEdu } from '../../core/models/education.mode';
import { EducationServices } from '../../core/services/education-services';
import { AdminEducationCard } from './admin-education-card/admin-education-card';

@Component({
  selector: 'app-admin-education',
  imports: [AdminEducationForm, AdminEducationCard],
  templateUrl: './admin-education.html',
  styleUrl: './admin-education.css',
})
export class AdminEducation implements OnInit {
  educations!: IEdu[];
  constructor(
    private _educationService: EducationServices,
    private _cdr: ChangeDetectorRef,
  ) {}
  ngOnInit(): void {
    this._educationService.getEdu().subscribe((data) => {
      this.educations = data;
      this._cdr.detectChanges();
    });
  }
}
