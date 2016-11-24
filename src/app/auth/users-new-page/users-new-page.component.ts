import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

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

  constructor(
    private roleService: RoleService, 
    private userService: UserService,
    private router: Router
  ) { }

  ngOnInit() {
    this.roleService.getRoles().subscribe(
      result => this.roles = result.roles,
      err => console.log(err)
    );
  }

  saveUser() {
    if (this.user.nome && this.user.password && this.user.email) {
      this.userService.saveUser(this.user).subscribe(
        result => {
          if (result.status && result.status == 200)
            this.router.navigate(['/users']);
        },
        err => console.log(err)
      );
    }
  }

}
