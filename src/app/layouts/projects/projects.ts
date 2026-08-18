import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ProjectServices } from '../../core/services/project-services';
import { IProject } from '../../core/models/project.model';
import { ProjectCard } from './project-card/project-card';

@Component({
  selector: 'app-projects',
  imports: [ProjectCard],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements OnInit {
  constructor(
    private _projectsService: ProjectServices,
    private _cdr: ChangeDetectorRef,
  ) {}
  projects!: IProject[];
  ngOnInit(): void {
    this._projectsService.getProjects().subscribe((data) => {
      this.projects = data as IProject[];
      this._cdr.detectChanges();
    });
  }
}
