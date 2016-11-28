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
        .map( (success: Response) => {console.log(success);
          let body = success.json();
          return body || [];
        })
        .catch(this.handleError);
    else
      return new Observable(observer => {
        observer.error('token expired');
      });
  }

  deleteUser(id) {
    return this.http.delete(this.url + '/user/' + id, this.options)
      .map( (success: Response) => {
        let body = success.status == 200 ? success.json() : {status: success.status, statusText: success.statusText};
        return body || false;
      })
      .catch(this.handleError);
  }

  private handleError(error: Response | any) {
    let errMsg = (error.message) ? error.message : error.status ? `${error.status} - ${error.statusText}` : 'Server error';
    let errObj = { error: errMsg, status: error.status ? error.status : 0, statusText: error.statusText ? error.statusText : ''};
    return Observable.throw(errObj);
  }

  getError() {
    return this.http.get(this.url + '/erro', this.options)
      .map(res => res.json())
      .catch(res => {
        // The error callback (second parameter) is called
        //return Observable.throw(res.json());
        // The success callback (first parameter) is called
        return Observable.of(res);
      });
      /*.map( (success: Response) => {
        let body = success.json();
        return body || {};
      })
      .catch(err => this.errTeste(err) );*/
  }

  private errTeste(error: Response | any) {
    console.log('errTeste', error);
    return Observable.throw(error);
  }

}
