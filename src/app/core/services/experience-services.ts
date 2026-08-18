import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { IExper } from '../models/exper.model';

@Service()
export class ExperienceServices {
  private _http = inject(HttpClient);
  private _apiURL = 'http://localhost:3000/work';
  getExps() {
    return this._http.get<IExper[]>(this._apiURL);
  }
  createExp(data: FormData) {
    return this._http.post(this._apiURL, data);
  }
  deleteExp(id: string) {
    return this._http.delete(this._apiURL + `/${id}`);
  }
  editExp(id: string, data: FormData) {
    return this._http.put(this._apiURL + `/${id}`, data);
  }
}
