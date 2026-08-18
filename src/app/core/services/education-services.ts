import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { IEdu } from '../models/education.mode';

@Service()
export class EducationServices {
  private _http = inject(HttpClient);
  private _apiURL = 'http://localhost:3000/education';
  getEdu() {
    return this._http.get<IEdu[]>(this._apiURL);
  }
  createEdu(data: FormData) {
    return this._http.post(this._apiURL, data);
  }
  deleteEdu(id: string) {
    return this._http.delete(this._apiURL + `/${id}`);
  }
  updateEdu(data: FormData, id: string) {
    return this._http.put(this._apiURL + `/${id}`, data);
  }
}
