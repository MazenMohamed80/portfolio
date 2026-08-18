import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { IMessage } from '../models/messages.model';

@Service()
export class MessageServices {
  private _http = inject(HttpClient);
  private _apiURL = 'http://localhost:3000/messages';
  getMe() {
    return this._http.get(this._apiURL + '/me');
  }
  getMessages() {
    return this._http.get<IMessage[]>(this._apiURL);
  }
  updateMe(data: FormData) {
    return this._http.put(this._apiURL + '/me', data);
  }
  sendMessage(data: FormData) {
    return this._http.post(this._apiURL, data);
  }
  deleteMessage(id: string) {
    return this._http.delete(this._apiURL + `/${id}`);
  }
  updateRead(id: string) {
    return this._http.put(this._apiURL + `/${id}`, {});
  }
}
