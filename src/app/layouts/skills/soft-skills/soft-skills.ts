import { Component, Input } from '@angular/core';
import { ISkill } from '../../../core/models/skills.model';

@Component({
  selector: 'app-soft-skills',
  imports: [],
  templateUrl: './soft-skills.html',
  styleUrl: './soft-skills.css',
})
export class SoftSkills {
  @Input() skill!: ISkill;
}
