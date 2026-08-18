import { Component, Input } from '@angular/core';
import { ISkill } from '../../../core/models/skills.model';

@Component({
  selector: 'app-tech-skills',
  imports: [],
  templateUrl: './tech-skills.html',
  styleUrl: './tech-skills.css',
})
export class TechSkills {
  @Input() skill!: ISkill
}
