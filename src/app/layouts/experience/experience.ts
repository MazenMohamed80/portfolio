import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ExperienceServices } from '../../core/services/experience-services';
import { IExper } from '../../core/models/exper.model';
import { Ex1 } from './exp-card/ex1/ex1';
import { Ex2 } from './exp-card/ex2/ex2';

@Component({
  selector: 'app-experience',
  imports: [Ex1, Ex2],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience implements OnInit {
  myExps!: IExper[];
  constructor(
    private _experienceService: ExperienceServices,
    private _cdr: ChangeDetectorRef,
  ) {}
  ngOnInit(): void {
    this._experienceService.getExps().subscribe({
      next: (data) => {
        this.myExps = data as IExper[];
        this._cdr.detectChanges();
      },
    });
  }
}
