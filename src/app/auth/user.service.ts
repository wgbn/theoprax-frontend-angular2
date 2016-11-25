import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Http, Response, Headers, RequestOptions } from '@angular/http';

import { Observable } from 'rxjs';

@Injectable()
export class UserService {

  private url: string = 'http://api.sgtp.tk/api';
  private headers: Headers = new Headers();
  private options: RequestOptions;

  constructor(private router: Router, private http: Http) {
    let token = JSON.parse(sessionStorage.getItem('user')).token;
    this.headers.append('Content-Type', 'application/json');
    this.headers.append('Authorization', 'Bearer ' + token);
    this.options = new RequestOptions({ headers: this.headers });
  }

  isLogged() {
    let user = sessionStorage.getItem('user');

    setTimeout(() => {
      if (user === null)
        this.router.navigate(['login']);
    }, 100);

    return user !== null;
  }

  setLogged(_user) {
    sessionStorage.setItem('user', JSON.stringify(_user));
  }

  loginUser(_user): Observable<any> {
    return this.http.post(this.url + '/auth/login', _user, this.options)
      .map(res => {
        let body = res.json();
        return body || {};
      })
      .catch(this.handleError);
  }

  logoutUser() {
    sessionStorage.clear();
    this.router.navigate(['login']);
  }

  saveUser(_user) {
    return this.http.post(this.url + '/auth/signup', _user, this.options)
      .map(res => {
        return res || {};
      })
      .catch(this.handleError);
  }

  getUsers() {
    return this.http.get(this.url + '/user', this.options)
      .map(res => {
        return res || {};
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
    } else {
      errMsg = error.message ? error.message : error.toString();
    }
    console.error('o erro', errMsg);
    return Observable.throw(errMsg);
  }

}
