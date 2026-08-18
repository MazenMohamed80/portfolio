import { Component, Input } from '@angular/core';
import { IExper } from '../../../../core/models/exper.model';

@Component({
  selector: 'app-ex2',
  imports: [],
  templateUrl: './ex2.html',
  styleUrl: './ex2.css',
})
export class Ex2 {
  @Input() skill!: IExper;
}
