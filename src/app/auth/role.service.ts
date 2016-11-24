import { Injectable } from '@angular/core';
import { Http, Response, Headers, RequestOptions } from '@angular/http';

import { Observable } from 'rxjs/Observable';

@Injectable()
export class RoleService {

  private url: string = 'http://api.sgtp.tk/api';
  private headers: Headers = new Headers();
  private options: RequestOptions;

  constructor(private http: Http) {
    let token = JSON.parse(sessionStorage.getItem('user')).token;
    this.headers.append('Content-Type', 'application/json');
    this.headers.append('Authorization', 'Bearer ' + token);
    this.options = new RequestOptions({ headers: this.headers });
  }

  getRoles() {
    return this.http.get(this.url + '/role', this.options)
      .map(res => {
        let body = res.json();
        return body || {};
      })
      .catch(this.handleError);
  }

  saveRole(role) {
    return this.http.post(this.url + '/role', role, this.options)
      .map(res => {
        return res;
      })
      .catch(this.handleError);
  }

  private handleError(error: Response | any) {
    // In a real world app, we might use a remote logging infrastructure
    let errMsg: string;
    if (error instanceof Response) {
      const body = error.json() || '';
      const err = body.error || JSON.stringify(body);
      errMsg = `${error.status} - ${error.statusText || ''} ${err}`;
      console.error('o erro', body.message);
    } else {
      errMsg = error.message ? error.message : error.toString();
    }
    return Observable.throw(errMsg);
  }

}
