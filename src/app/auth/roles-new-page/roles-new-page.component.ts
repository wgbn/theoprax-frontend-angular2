import {Component, OnInit, Output, EventEmitter} from '@angular/core';

import {RoleService} from '../role.service';
import {AccessService} from '../access.service';
import {EventEmitterService} from '../../shared/event-emitter.service';

@Component({
    selector: 'app-roles-new-page',
    templateUrl: './roles-new-page.component.html',
    styleUrls: ['./roles-new-page.component.scss']
})
export class RolesNewPageComponent implements OnInit {

    role: any = {};
    accesses: Array<any> = [];
    roleAccessesId: Array<any> = [];
    roleAccessesRule: Array<any> = [];
    showRoleForm: boolean = true;
    showLoader: boolean = false;

    @Output() newRoleResult: EventEmitter<any> = new EventEmitter<any>();

    constructor(private roleService: RoleService, private accessService: AccessService) { }

    ngOnInit(): void {
        this.loadAccesses();
    }

    loadAccesses(): void {
        this.accessService.getAccessses().subscribe(
            success => this.accesses = success.body.accesses,
            err => console.log(err)
        );
    }

    formatAccessRoles(): Array<any> {
        let result: Array<any> = [];

        this.roleAccessesId.forEach( (val, idx) => {
            result.push({
                access: val,
                edit: this.roleAccessesRule[idx]
            });
        });

        return result;
    }

    saveRole(): void {
        if (this.role.nome && this.role.descricao && this.roleAccessesId.length > 0) {
            this.showLoader = true;

            this.role.accesses = this.formatAccessRoles();

            this.roleService.saveRole(this.role).subscribe(
                success => {
                    this.showLoader = false;
                    if (success.status == 201) {
                        this.role = {};
                        this.roleAccessesId = [];
                        this.roleAccessesRule = [];
                        this.loadAccesses();
                        this.showRoleForm = true;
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
        if (this.roleAccessesId.indexOf(id) == -1) {
            this.roleAccessesId.push(id);
            this.roleAccessesRule.push(0);
        } else {
            this.roleAccessesId.splice(this.roleAccessesId.indexOf(id), 1);
        }
    }

    visibleClick(id: number): void {
        let index = this.roleAccessesId.indexOf(id);

        if (index > -1) {
            let val = this.roleAccessesRule[index];
            this.roleAccessesRule[index] = val ? 0 : 1;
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

    checked(id: number): boolean {
        return this.roleAccessesId.indexOf(id) == -1;
    }

}
