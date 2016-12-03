import {Component, OnInit} from '@angular/core';
import {Router} from '@angular/router';

import {RoleService} from '../role.service';
import {UtilsService} from '../../shared/utils.service';
import {EventEmitterService} from '../../shared/event-emitter.service';

@Component({
    selector: 'app-roles-page',
    templateUrl: './roles-page.component.html',
    styleUrls: ['./roles-page.component.scss']
})
export class RolesPageComponent implements OnInit {

    roles: Array<any> = [];
    roleSelected: number;
    showNewRole: boolean = false;
    showLoader: boolean = false;

    constructor(private roleService: RoleService, private router: Router) {
        EventEmitterService.get('onDeleteRole').subscribe( data => this.onDeleteConfirm(data) );
    }

    ngOnInit(): void {
        if (UtilsService.checkAccessRole('roles'))
            this.loadRoles();
        else
            this.router.navigate(['/']);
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

    deleteRole(id: number): void {
        this.roleSelected = id;
        EventEmitterService.get('confirmService').emit({
            title: 'Confirmação',
            text: 'Tem certeza que deseja excluir este papel?',
            action: 'onDeleteRole'
        });
    }

    onDeleteConfirm(data: any): void {
        if (data && this.roleSelected) {
            this.showLoader = true;
            this.roleService.deleteRole(this.roleSelected).subscribe(
                success => this.loadRoles(),
                err => {
                    this.showLoader = false;
                    EventEmitterService.get('alertService').emit({
                        title: 'Ooops!',
                        text: 'Ocorreu um erro ao excluir o papel. Tente novamente mais tarde.'
                    });
                }
            );
        }
    }

}
