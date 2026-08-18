import { ChangeDetectorRef, Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ExperienceServices } from '../../../core/services/experience-services';

@Component({
  selector: 'app-admin-experience-form',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-experience-form.html',
  styleUrl: './admin-experience-form.css',
})
export class AdminExperienceForm {
  constructor(
    private _experService: ExperienceServices,
    private _cdr: ChangeDetectorRef,
  ) {}
  addExperience: FormGroup = new FormGroup({
    jobTitle: new FormControl(''),
    company: new FormControl(''),
    employmentType: new FormControl(''),
    dateRange: new FormControl(''),
    bulletPoints: new FormControl(''),
  });
  message: string | null = null;
  createExperience() {
    this._experService.createExp(this.addExperience.value).subscribe((data) => {
      try{
        console.log(data);
        this.message = 'Done, Refresh for Updates';
        this._cdr.detectChanges();
      }catch(err){
        console.log(err);
        this.message = "Error... see logs"
      }
    });
  }
}
