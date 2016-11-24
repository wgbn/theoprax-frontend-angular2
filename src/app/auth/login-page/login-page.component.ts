import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'; 

import { UserService } from '../user.service';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss']
})
export class LoginPageComponent implements OnInit {

  backImage: string;
  user: string;
  password: string;

  constructor(private userService: UserService, private router: Router) {
    this.backImage = 'assets/img/backs/' + (Math.floor(Math.random() * (6 - 1 + 1)) + 1) + '.jpg';
  }

  ngOnInit() { }

  goLogin() {
    if (this.user && this.password) {
      this.userService.loginUser({ email: this.user, password: this.password }).subscribe(
        success => {
          this.userService.setLogged({ email: this.user, token: success.token });
          this.router.navigate(['/'])
        },
        error => console.log(error)
      );
    }
  }

}
