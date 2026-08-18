import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { ISkill } from '../../../core/models/skills.model';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SkillsService } from '../../../core/services/skills-service';

@Component({
  selector: 'app-admin-skills-card',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-skills-card.html',
  styleUrl: './admin-skills-card.css',
})
export class AdminSkillsCard implements OnInit {
  constructor(
    private _skillService: SkillsService,
    private _cdr: ChangeDetectorRef,
  ) {}
  message: string | null = null;
  @Input() mySkill!: ISkill;
  badgeForm: FormGroup = new FormGroup({
    badge: new FormControl(''),
    id: new FormControl(''),
  });
  skillEditForm: FormGroup = new FormGroup({
    category: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(150),
    ]),
    isTech: new FormControl(''),
    id: new FormControl(''),
  });
  badgeSubmit() {
    this.badgeForm.patchValue({ id: this.mySkill._id });
    console.log(this.badgeForm.value);
    this._skillService.addBadge(this.badgeForm.value).subscribe((data) => {
      console.log(data);
      this.message = 'Done, Refresh for latest Form';
      this._cdr.detectChanges();
    });
  }
  badgeRemove(badge: string, id: string) {
    this._skillService.deleteBadge(badge, id).subscribe((data) => {
      console.log(data);
      this.message = 'Done, Refresh for latest Form';
      this._cdr.detectChanges();
    });
  }
  deleteCategory(id: string) {
    this._skillService.deleteSkill(id).subscribe((data) => {
      console.log(data);
      this.message = 'Done, Refresh for latest Form';
      this._cdr.detectChanges();
    });
  }
  skillEdit() {
    this._skillService.editSkill(this.skillEditForm.value, this.mySkill._id).subscribe((data) => {
      console.log(data);
      this.message = 'Done, Refresh for latest updates';
      this._cdr.detectChanges();
    });
  }
  ngOnInit(): void {
    this.skillEditForm.patchValue({
      category: this.mySkill.category,
      isTech: this.mySkill.isTech,
      id: this.mySkill._id,
    });
  }
}
