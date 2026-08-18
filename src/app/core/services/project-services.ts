import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { IProject } from '../models/project.model';

@Service()
export class ProjectServices {
  private _http = inject(HttpClient);
  private _apiURL = 'http://localhost:3000/projects';
  getProjects() {
    return this._http.get<IProject[]>(this._apiURL);
  }
  createProject(data: FormData) {
    return this._http.post(this._apiURL, data);
  }
  deleteProject(id: string) {
    return this._http.delete(this._apiURL + `/${id}`);
  }
  updateProject(data: FormData, id: string) {
    return this._http.put(this._apiURL + `/${id}`, data)
  }
}
