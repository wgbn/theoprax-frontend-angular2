import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable()
export class UserService {

  constructor(private router: Router) { }

  isLogged() {
    let user = sessionStorage.getItem('user');
    setTimeout(() => this.router.navigate(['login']), 100);
    return user !== null;
  }

}
