import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AdminProjectsForm } from './admin-projects-form/admin-projects-form';
import { ProjectServices } from '../../core/services/project-services';
import { IProject } from '../../core/models/project.model';
import { AdminProjectsCard } from './admin-projects-card/admin-projects-card';

@Component({
  selector: 'app-admin-projects',
  imports: [AdminProjectsForm, AdminProjectsCard],
  templateUrl: './admin-projects.html',
  styleUrl: './admin-projects.css',
})
export class AdminProjects implements OnInit {
  constructor(
    private _projectService: ProjectServices,
    private _cdr: ChangeDetectorRef,
  ) {}
  projects!: IProject[];
  ngOnInit(): void {
    this._projectService.getProjects().subscribe((data) => {
      console.log(data);
      this.projects = data as IProject[];
      this._cdr.detectChanges();
    });
  }
}
