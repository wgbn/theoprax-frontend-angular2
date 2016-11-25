import { Component, OnInit } from '@angular/core';

import { UserService } from '../../auth/user.service';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent implements OnInit {

  showSettings: boolean = false;

  constructor(private userService: UserService) { }

  ngOnInit() { }

  settingsClick() {
    this.showSettings = !this.showSettings;
  }

  logoutClick() {
    this.userService.logoutUser();
  }

}
