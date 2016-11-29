import { Component, OnInit, Output, EventEmitter } from '@angular/core';
//import { Router } from '@angular/router';

import { UserService } from '../user.service';
import { RoleService } from '../role.service';

@Component({
  selector: 'app-users-new-page',
  templateUrl: './users-new-page.component.html',
  styleUrls: ['./users-new-page.component.scss']
})
export class UsersNewPageComponent implements OnInit {

  user: any = {};
  roles: Array<any> = [];
  userRoles: Array<number> = [];
  showLoader: boolean = false;

  @Output() newUserResult: EventEmitter<any> = new EventEmitter<any>();

  constructor(
    private roleService: RoleService, 
    private userService: UserService,
    //private router: Router
  ) { }

  ngOnInit(): void {
    this.roleService.getRoles().subscribe(
      result => this.roles = result.body.roles,
      //err => console.log('deu erro', err)
    );
  }

  saveUser(): void {
    if (this.user.nome && this.user.password && this.user.email && this.userRoles.length) {
      this.showLoader = true;

      this.user.roles = this.userRoles;

      this.userService.saveUser(this.user).subscribe(
        result => {
          this.showLoader = false;
          if (result.status && result.status == 201){ 
            this.newUserResult.emit(true);
            this.user = {};
            this.userRoles = [];
          }
        },
        err => {
          //console.log(err);
          this.showLoader = false;
        }
      );
    }
  }

}
