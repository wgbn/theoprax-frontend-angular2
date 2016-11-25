import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Http, Response, Headers, RequestOptions } from '@angular/http';

import { Observable } from 'rxjs';

import { UtilsService } from '../shared/utils.service';

@Injectable()
export class UserService {

  private url: string = 'http://api.sgtp.tk/api';
  private headers: Headers = new Headers();
  private options: RequestOptions;

  constructor(
    private router: Router, 
    private http: Http,
    private utils: UtilsService
  ) {
    let user = sessionStorage.getItem('user');
    let token = user !== null ? JSON.parse(user).token : '';
    this.headers.append('Content-Type', 'application/json');
    this.headers.append('Authorization', 'Bearer ' + token);
    this.options = new RequestOptions({ headers: this.headers });
  }

  isLogged() {
    let user = sessionStorage.getItem('user');

    setTimeout(() => {
      if (user === null || this.utils.checkExpiresToken())
        this.router.navigate(['login']);
    }, 100);

    return user !== null;
  }

  setLogged(_user) {
    _user.timestamp = moment().valueOf();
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
    this.isLogged();

    if (!this.utils.checkExpiresToken())
      return this.http.post(this.url + '/user', _user, this.options)
        .map(res => {
          return res || {};
        })
        .catch(this.handleError);
    else
      return new Observable(observer => {
        observer.error('token expired');
      });
  }

  getUsers() {
    this.isLogged();

    if (!this.utils.checkExpiresToken())
      return this.http.get(this.url + '/user', this.options)
        .map(success => {
          return success.json();
        })
        .catch( (errorRes: Response) => {
          return Observable.throw(errorRes);
        });
    else
      return new Observable(observer => {
        observer.error('token expired');
      });
  }

  private handleError(error: Response | any) {
    let details = { detail: error.json(), status: error.status };
    return Observable.throw(details);
  }

}
