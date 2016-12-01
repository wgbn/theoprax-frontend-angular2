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
    roleAccesses: Array<any> = [];
    showRoleForm: boolean = true;
    showLoader: boolean = false;

    @Output() newRoleResult: EventEmitter<any> = new EventEmitter<any>();

    constructor(private roleService: RoleService) { }

    ngOnInit(): void { }

    saveRole(): void {
        if (this.role.nome && this.role.descricao && this.roleAccesses.length > 0) {
            this.showLoader = true;

            this.role.accesses = this.roleAccesses;

            this.roleService.saveRole(this.role).subscribe(
                success => {
                    this.showLoader = false;
                    if (success.status == 201) {
                        this.role = {};
                        this.newRoleResult.emit(true);
                    }
                },
                err => {
                    this.showLoader = false;
                    console.log(err);
                }
            );
        }
    }

    accessClick(id: number): void {
        if (this.roleAccesses.indexOf(id) == -1) {
            this.roleAccesses.push(id);
        } else {
            this.roleAccesses.splice(this.roleAccesses.indexOf(id), 1);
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
