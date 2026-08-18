import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IExper } from '../../core/models/exper.model';
import { ExperienceServices } from '../../core/services/experience-services';
import { AdminExperienceCard } from './admin-experience-card/admin-experience-card';
import { AdminExperienceForm } from './admin-experience-form/admin-experience-form';

@Component({
  selector: 'app-admin-experience',
  imports: [AdminExperienceCard, AdminExperienceForm],
  templateUrl: './admin-experience.html',
  styleUrl: './admin-experience.css',
})
export class AdminExperience implements OnInit {
  constructor(
    private _expService: ExperienceServices,
    private _cdr: ChangeDetectorRef,
  ) {}
  myExps!: IExper[];
  ngOnInit(): void {
    this._expService.getExps().subscribe((data) => {
      console.log(data);
      this.myExps = data as IExper[];
      this._cdr.detectChanges();
    });
  }
}
