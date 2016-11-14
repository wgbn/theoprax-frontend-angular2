import { Component, OnInit } from '@angular/core';

import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss']
})
export class LoginPageComponent implements OnInit {

  backImage: string;

  constructor(private userService: UserService) {
    this.backImage = 'assets/img/backs/' + (Math.floor(Math.random() * (6 - 1 + 1)) + 1) + '.jpg';
  }

  ngOnInit() { }

}
