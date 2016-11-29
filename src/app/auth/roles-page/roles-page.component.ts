import { Component, OnInit } from '@angular/core';
import { RoleService } from '../role.service';

import { Role } from '../auth.models';

@Component({
  selector: 'app-roles-page',
  templateUrl: './roles-page.component.html',
  styleUrls: ['./roles-page.component.scss']
})
export class RolesPageComponent implements OnInit {

  roles: Array<any> = [];
  showNewRole: boolean = false;
  showLoader: boolean = false;

  constructor(private roleService: RoleService) { }

  ngOnInit(): void {
    this.loadRoles();
  }

  private loadRoles(): void {
    this.showLoader = true;
    this.roleService.getRoles().subscribe(
      result => {
        this.showLoader = false;
        this.roles = result.body.roles;
      },
      err => {
        this.showLoader = false;
        //console.log(err);
      }
    );
  }

  newRoleClick(): void {
    this.showNewRole = true;
  }

  onDrawerResult(e): void {
    this.showNewRole = e;
  }

  onNewRoleResult(e): void {
    if (e) {
      this.loadRoles();
      this.showNewRole = false;
    }
  }

}
