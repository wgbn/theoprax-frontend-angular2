import { Injectable } from '@angular/core';
//import { Http, Response, Headers, RequestOptions } from '@angular/http';

import { Observable } from 'rxjs/Observable';

import { HttpStatusService } from '../shared/http-status.service';

@Injectable()
export class RoleService {

  private url: string = 'http://api.sgtp.tk/api';
  /*private headers: Headers = new Headers();
  private options: RequestOptions;*/

  constructor(/*private http: Http,*/ private http: HttpStatusService) {
    /*let token = JSON.parse(sessionStorage.getItem('user')).token;
    this.headers.append('Content-Type', 'application/json');
    this.headers.append('Authorization', 'Bearer ' + token);
    this.options = new RequestOptions({ headers: this.headers });*/
  }

  getRoles() {
    /*return this.http.get(this.url + '/role', this.options)
      .map(res => {
        let body = res.json();
        return body || {};
      })
      .catch(err => this.handleError(err));*/
    return this.http.get('/role', true);
  }

  saveRole(role) {
    /*return this.http.post(this.url + '/role', role, this.options)
      .map(res => {
        return res;
      })
      .catch(err => this.handleError(err));*/
    return this.http.post('/role', role, true);
  }

  /*private handleError(error: Response | any) {
    this.hs.checkStatus(error);
    let errMsg = (error.message) ? error.message : error.status ? `${error.status} - ${error.statusText}` : 'Server error';
    let errObj = { error: errMsg, status: error.status ? error.status : 0, statusText: error.statusText ? error.statusText : ''};
    return Observable.throw(errObj);
  }*/

}
