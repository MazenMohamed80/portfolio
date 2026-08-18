import { ChangeDetectorRef, Component, Input, input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SkillsService } from '../../../core/services/skills-service';
import { ISkill } from '../../../core/models/skills.model';

@Component({
  selector: 'app-admin-skills-form',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-skills-form.html',
  styleUrl: './admin-skills-form.css',
})
export class AdminSkillsForm {
  constructor(
    private _skillsService: SkillsService,
    private _cdr: ChangeDetectorRef,
  ) {}
  @Input() mySkill!: ISkill;
  success: string | null = null;
  myForm: FormGroup = new FormGroup({
    category: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(150),
    ]),
    isTech: new FormControl(true),
  });
  badgeForm: FormGroup = new FormGroup({
    skill: new FormControl('', [Validators.required]),
    id: new FormControl(''),
  });
  onSubmit() {
    this._skillsService.createSkill(this.myForm.value).subscribe({
      next: (res) => {
        this.success = 'Created Successfully';
        this._cdr.detectChanges();
        console.log(res);
      },
      error: (res) => {
        this.success = "Error Creating"
        this._cdr.detectChanges()
        console.log(res);
      },
    });
  }
}
