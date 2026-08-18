import { Component, Input, input } from '@angular/core';
import { IExper } from '../../../../core/models/exper.model';

@Component({
  selector: 'app-ex1',
  imports: [],
  templateUrl: './ex1.html',
  styleUrl: './ex1.css',
})
export class Ex1 {
  @Input() skill!:IExper;
}
