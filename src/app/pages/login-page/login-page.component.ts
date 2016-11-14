import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss']
})
export class LoginPageComponent implements OnInit {

  backImage: string;

  constructor() {
    this.backImage = 'assets/img/backs/' + (Math.floor(Math.random() * (6 - 1 + 1)) + 1) + '.jpg';
  }

  ngOnInit() { }

}
