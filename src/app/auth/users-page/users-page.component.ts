import { Component, OnInit } from '@angular/core';

import { UserService } from '../user.service';

@Component({
  selector: 'app-users-page',
  templateUrl: './users-page.component.html',
  styleUrls: ['./users-page.component.scss']
})
export class UsersPageComponent implements OnInit {

  showNewUser: boolean = false;
  showLoader: boolean = false;
  users: Array<any> = [];

  constructor(private userService: UserService) { }

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.showLoader = true;
    this.userService.getUsers().subscribe(
      result => {
        this.showLoader = false;
        if (result.status == 200) {
          this.users = result.json().users;
        }
      },
      err => {
        this.showLoader = false;
        console.log(err);
      }
    );
  }

  newUserClick() {
    this.showNewUser = true;
  }

  onDrawerResult(e) {
    this.showNewUser = e;
  }

  onNewUserResult(e) {
    if (e) {
      this.loadUsers();
      this.showNewUser = false;
    }
  }

}
