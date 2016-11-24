import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { RoleService } from '../role.service';

@Component({
  selector: 'app-roles-new-page',
  templateUrl: './roles-new-page.component.html',
  styleUrls: ['./roles-new-page.component.scss']
})
export class RolesNewPageComponent implements OnInit {

  nome: string;
  descricao: string;

  constructor(private roleService: RoleService, private router: Router) { }

  ngOnInit() { }

  saveRole() {
    if (this.nome && this.descricao) {
      this.roleService.saveRole({ nome: this.nome, descricao: this.descricao }).subscribe(
        success => {
          if (success.status == 201)
            this.router.navigate(['/roles']);
        },
        err => console.log(err)
      );
    }
  }

}
