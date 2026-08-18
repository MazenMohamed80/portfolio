import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { TechSkills } from './tech-skills/tech-skills';
import { SoftSkills } from './soft-skills/soft-skills';
import { SkillsService } from '../../core/services/skills-service';
import { ISkill } from '../../core/models/skills.model';

@Component({
  selector: 'app-skills',
  imports: [TechSkills, SoftSkills],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills implements OnInit {
  constructor(
    private _skillService: SkillsService,
    private _cdr: ChangeDetectorRef,
  ) {}
  techSkills!: ISkill[];
  softSkills!: ISkill[];
  ngOnInit(): void {
    this._skillService.getSkills().subscribe((data) => {
      this.techSkills = data.filter((el) => el.isTech == true);
      this.softSkills = data.filter((el) => el.isTech != true);
      this._cdr.detectChanges()
    });
  }
}
