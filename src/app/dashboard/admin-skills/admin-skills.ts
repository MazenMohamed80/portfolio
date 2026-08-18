import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AdminSkillsForm } from './admin-skills-form/admin-skills-form';
import { AdminSkillsCard } from './admin-skills-card/admin-skills-card';
import { SkillsService } from '../../core/services/skills-service';
import { ISkill } from '../../core/models/skills.model';

@Component({
  selector: 'app-admin-skills',
  imports: [AdminSkillsForm, AdminSkillsCard],
  templateUrl: './admin-skills.html',
  styleUrl: './admin-skills.css',
})
export class AdminSkills implements OnInit {
  constructor(
    private _skillsService: SkillsService,
    private _cdr: ChangeDetectorRef,
  ) {}
  skills!: ISkill[];
  message: string | null = null;
  ngOnInit(): void {
    this._skillsService.getSkills().subscribe({
      next: (data) => {
        this.skills = data;
        this.message = 'Done Successfully';
        this._cdr.detectChanges();
        console.log(data);
      },
      error: (data) => {
        this.message = 'Error';
        this._cdr.detectChanges()
        console.log(data);
      },
    });
  }
}
