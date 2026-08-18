import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { IProject } from '../../../core/models/project.model';
import { ProjectServices } from '../../../core/services/project-services';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ɵInternalFormsSharedModule,
} from '@angular/forms';

@Component({
  selector: 'app-admin-projects-card',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-projects-card.html',
  styleUrl: './admin-projects-card.css',
})
export class AdminProjectsCard implements OnInit {
  constructor(
    private _projectService: ProjectServices,
    private _cdr: ChangeDetectorRef,
  ) {}
  @Input() project!: IProject;
  editProject: FormGroup = new FormGroup({
    _id: new FormControl(''),
    projectTitle: new FormControl(''),
    category: new FormControl(''),
    projectDesc: new FormControl(''),
    technos: new FormControl(''),
  });
  message: string | null = null;
  updateProject() {
    this._projectService
      .updateProject(this.editProject.value, this.project._id)
      .subscribe((data) => {
        console.log(data);
        ((this.message = 'Updated Successfully, Refresh for Updates'), this._cdr.detectChanges());
      });
  }
  deleteProject(id: string) {
    this._projectService.deleteProject(id).subscribe((data) => {
      console.log(data);
      this.message = 'Deleted Successfully';
      this._cdr.detectChanges();
    });
  }
  ngOnInit(): void {
    this.editProject.patchValue({
      _id: this.project._id,
      projectTitle: this.project.projectTitle,
      projectDesc: this.project.projectDesc,
      category: this.project.category,
      technos: this.project.technos,
    });
  }
}
