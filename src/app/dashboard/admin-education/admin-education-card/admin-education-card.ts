import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { IEdu } from '../../../core/models/education.mode';
import { EducationServices } from '../../../core/services/education-services';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-education-card',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-education-card.html',
  styleUrl: './admin-education-card.css',
})
export class AdminEducationCard implements OnInit {
  constructor(
    private _educationServices: EducationServices,
    private _cdr: ChangeDetectorRef,
  ) {}
  message: string | null = null;
  @Input() education!: IEdu;
  EditEducation: FormGroup = new FormGroup({
    programTitle: new FormControl(''),
    provider: new FormControl(''),
    location: new FormControl(''),
    duration: new FormControl(''),
    isCert: new FormControl(false),
  });
  deleteEducation() {
    this._educationServices.deleteEdu(this.education._id).subscribe((data) => {
      console.log(data);
      this.message = 'Deleted Successfully, Refresh For Updates';
      this._cdr.detectChanges();
    });
  }
  editEducation() {
    this._educationServices
      .updateEdu(this.EditEducation.value, this.education._id)
      .subscribe((data) => {
        console.log(data);
        this.message = 'Updated Successfully, Refresh For Updates';
      });
  }
  ngOnInit(): void {
    this.EditEducation.patchValue({
      programTitle: this.education.programTitle,
      provider: this.education.provider,
      location: this.education.location,
      duration: this.education.duration,
      isCert: this.education.isCert,
    });
  }
}
