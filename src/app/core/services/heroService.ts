import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { IHero } from '../models/hero.model';

@Service()
export class HeroService {
  private _http = inject(HttpClient);
  private _apiURL = 'http://localhost:3000/hero';
  getHero() {
    return this._http.get<IHero[]>(this._apiURL);
  }
  putHero(form:FormData){
    return this._http.put(this._apiURL, form)
  }
}
