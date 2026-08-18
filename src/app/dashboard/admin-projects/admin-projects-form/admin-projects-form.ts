import { ChangeDetectorRef, Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, ɵInternalFormsSharedModule } from '@angular/forms';
import { ProjectServices } from '../../../core/services/project-services';

@Component({
  selector: 'app-admin-projects-form',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-projects-form.html',
  styleUrl: './admin-projects-form.css',
})
export class AdminProjectsForm {
  constructor(
    private _projectServices: ProjectServices,
    private _cdr: ChangeDetectorRef,
  ) {}
  createProject: FormGroup = new FormGroup({
    projectTitle: new FormControl(''),
    category: new FormControl(''),
    projectDesc: new FormControl(''),
    technos: new FormControl(''),
  });
  addProject() {
    this._projectServices.createProject(this.createProject.value).subscribe((data) => {
      console.log(data);
      this._cdr.detectChanges();
    });
  }
}
