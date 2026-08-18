import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { IExper } from '../../../core/models/exper.model';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ExperienceServices } from '../../../core/services/experience-services';

@Component({
  selector: 'app-admin-experience-card',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-experience-card.html',
  styleUrl: './admin-experience-card.css',
})
export class AdminExperienceCard implements OnInit {
  message: string | null = null;
  constructor(
    private _expServices: ExperienceServices,
    private _cdr: ChangeDetectorRef,
  ) {}
  editExperience: FormGroup = new FormGroup({
    jobTitle: new FormControl(''),
    company: new FormControl(''),
    employmentType: new FormControl(''),
    dateRange: new FormControl(''),
    bulletPoints: new FormControl(''),
  });
  @Input() myExper!: IExper;
  deleteExp() {
    this._expServices.deleteExp(this.myExper._id).subscribe((data) => {
      console.log(data);
      this._cdr.detectChanges();
      this.message = 'Done, Refresh for Updates';
      this._cdr.detectChanges();
    });
  }
  editExp() {
    console.log(this.myExper._id);
    this._expServices.editExp(this.myExper._id, this.editExperience.value).subscribe((data) => {
      console.log(data);
      this.message = 'Done, Refresh for Updates';
      this._cdr.detectChanges;
    });
  }
  ngOnInit(): void {
    this.editExperience.patchValue({
      jobTitle: this.myExper.jobTitle,
      company: this.myExper.company,
      employmentType: this.myExper.employmentType,
      dateRange: this.myExper.dateRange,
      bulletPoints: this.myExper.bulletPoints,
    });
  }
}
