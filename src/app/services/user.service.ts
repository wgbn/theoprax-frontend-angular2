import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

import { Observable } from 'rxjs';

@Injectable()
export class UserService {

  constructor(private router: Router) { }

  isLogged() {
    let user = sessionStorage.getItem('user');
    setTimeout(() => this.router.navigate(['login']), 100);
    return user !== null;
  }

  loginUser(_user): Observable<any> {
    sessionStorage.setItem('user', JSON.stringify(_user));
    return new Observable<any>();
  }

}
