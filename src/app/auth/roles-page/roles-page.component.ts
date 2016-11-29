import { Component, OnInit } from '@angular/core';
import { RoleService } from '../role.service';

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

  ngOnInit() {
    this.loadRoles();
  }

  private loadRoles() {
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

  newRoleClick() {
    this.showNewRole = true;
  }

  onDrawerResult(e) {
    this.showNewRole = e;
  }

  onNewRoleResult(e) {
    if (e) {
      this.loadRoles();
      this.showNewRole = false;
    }
  }

}
