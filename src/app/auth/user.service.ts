import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

import { Observable } from 'rxjs';

import { UtilsService } from '../shared/utils.service';
import { HttpStatusService } from '../shared/http-status.service';
import { User } from './auth.models';

@Injectable()
export class UserService {

  constructor(
    private router: Router,
    private utils: UtilsService,
    private http: HttpStatusService
  ) {}

  isLogged(): any {
    let user = sessionStorage.getItem('user');

    setTimeout(() => {
      if (user === null || this.utils.checkExpiresToken())
        this.router.navigate(['login']);
    }, 100);

    return user !== null;
  }

  setLogged(result: any): void {
    result.timestamp = moment().valueOf();
    sessionStorage.setItem('user', JSON.stringify(result));
  }

  loginUser(_user): Observable<any> {
    return this.http.post('/auth/login', _user);
  }

  logoutUser(): void {
    sessionStorage.clear();
    this.router.navigate(['login']);
  }

  saveUser(_user): Observable<any> {
    this.isLogged();
    return this.http.post('/user', _user, true);
  }

  getUsers(): Observable<any> {
    this.isLogged();
    return this.http.get('/user', true);
  }

  deleteUser(id): Observable<any> {
    return this.http.delete('/user/' + id, true);
  }

}
