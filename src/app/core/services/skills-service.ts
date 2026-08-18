import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { ISkill } from '../models/skills.model';

@Service()
export class SkillsService {
  private _http = inject(HttpClient);
  private _apiURL = 'http://localhost:3000/skills';
  getSkills() {
    return this._http.get<ISkill[]>(this._apiURL);
  }
  createSkill(data: FormData) {
    return this._http.post(this._apiURL, data);
  }
  addBadge(data: { badge: string; id: string }) {
    return this._http.post(this._apiURL + `/${data.id}/badges`, data);
  }
  deleteBadge(badge: string, id: string) {
    return this._http.delete(this._apiURL + `/${id}/badges`, {
      body: { badge: badge },
    });
  }
  deleteSkill(id: string) {
    return this._http.delete(this._apiURL + `/${id}`);
  }
  editSkill(data: FormData, id: string) {
    return this._http.put(this._apiURL + `/${id}`, data);
  }
}
