import {Component, OnInit, Output, EventEmitter} from '@angular/core';

import {RoleService} from '../role.service';
import {EventEmitterService} from '../../shared/event-emitter.service';

@Component({
    selector: 'app-roles-new-page',
    templateUrl: './roles-new-page.component.html',
    styleUrls: ['./roles-new-page.component.scss']
})
export class RolesNewPageComponent implements OnInit {

    role: any = {};
    accesses: Array<any> = [];
    showRoleForm: boolean = true;

    @Output() newRoleResult: EventEmitter<any> = new EventEmitter<any>();

    constructor(private roleService: RoleService) { }

    ngOnInit(): void { }

    saveRole(): void {
        if (this.role.nome && this.role.descricao) {
            this.roleService.saveRole({nome: this.role.nome, descricao: this.role.descricao}).subscribe(
                success => {
                    if (success.status == 201) {
                        //this.router.navigate(['/roles']);
                        this.role = {};
                        this.newRoleResult.emit(true);
                    }
                },
                err => console.log(err)
            );
        }
    }

    continueClick(): void {
        if (this.role.nome && this.role.descricao)
            this.showRoleForm = false;
        else
            EventEmitterService.get('alertService').emit({
                title: 'Ooops!',
                text: 'Você precisa preencher todos os campos.'
            });
    }

}
