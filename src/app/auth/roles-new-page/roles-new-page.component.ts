import { Component, OnInit, Output, EventEmitter } from '@angular/core';
//import { Router } from '@angular/router';

import { RoleService } from '../role.service';

@Component({
  selector: 'app-roles-new-page',
  templateUrl: './roles-new-page.component.html',
  styleUrls: ['./roles-new-page.component.scss']
})
export class RolesNewPageComponent implements OnInit {

  role: any = {};

  @Output() newRoleResult: EventEmitter<any> = new EventEmitter<any>();

  constructor(
    private roleService: RoleService, 
    //private router: Router
  ) { }

  ngOnInit(): void { }

  saveRole(): void {
    if (this.role.nome && this.role.descricao) {
      this.roleService.saveRole({ nome: this.role.nome, descricao: this.role.descricao }).subscribe(
        success => {
          if (success.status == 201){
            //this.router.navigate(['/roles']);
            this.role = {};
            this.newRoleResult.emit(true);
          }
        },
        err => console.log(err)
      );
    }
  }

}
