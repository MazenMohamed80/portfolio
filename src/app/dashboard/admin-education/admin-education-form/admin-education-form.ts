import { ChangeDetectorRef, Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { EducationServices } from '../../../core/services/education-services';

@Component({
  selector: 'app-admin-education-form',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-education-form.html',
  styleUrl: './admin-education-form.css',
})
export class AdminEducationForm {
  constructor(
    private _educationService: EducationServices,
    private _cdr: ChangeDetectorRef,
  ) {}
  AddEducation: FormGroup = new FormGroup({
    programTitle: new FormControl(''),
    provider: new FormControl(''),
    location: new FormControl(''),
    duration: new FormControl(''),
    isCert: new FormControl(false),
  });
  message: string | null = null;
  addEducation() {
    this._educationService.createEdu(this.AddEducation.value).subscribe((data) => {
      console.log(data);
      this.message = 'Created Successfully, Refresh for Updates';
      this._cdr.detectChanges();
    });
  }
}
