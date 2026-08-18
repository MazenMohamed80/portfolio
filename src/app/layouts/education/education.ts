import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { EducationServices } from '../../core/services/education-services';
import { IEdu } from '../../core/models/education.mode';
import { EducationCard } from './education-card/education-card';
import { EducationCertCard } from "./education-cert-card/education-cert-card";

@Component({
  selector: 'app-education',
  imports: [EducationCard, EducationCertCard],
  templateUrl: './education.html',
  styleUrl: './education.css',
})
export class Education implements OnInit {
  constructor(
    private _educationService: EducationServices,
    private _cdr: ChangeDetectorRef,
  ) {}
  Educations!: IEdu[];
  EducationsCert!: IEdu[];

  ngOnInit(): void {
    this._educationService.getEdu().subscribe((data) => {
      this.Educations = data.filter((edu) => edu.isCert == true);
      this.EducationsCert = data.filter((edu) => edu.isCert == false);
      this._cdr.detectChanges();
    });
  }
}
