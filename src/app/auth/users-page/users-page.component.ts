import {Component, OnInit} from '@angular/core';
import {Router} from '@angular/router';

import {UserService} from '../user.service';
import {UtilsService} from '../../shared/utils.service';
import {EventEmitterService} from '../../shared/event-emitter.service';

@Component({
    selector: 'app-users-page',
    templateUrl: './users-page.component.html',
    styleUrls: ['./users-page.component.scss']
})
export class UsersPageComponent implements OnInit {

    showNewUser: boolean = false;
    showLoader: boolean = false;
    users: Array<any> = [];

    private userSelected: number;

    constructor(private userService: UserService, private router: Router) {
        EventEmitterService.get('onDeleteUser').subscribe(data => this.onDeleteConfirm(data));
    }

    ngOnInit(): void {
        if (UtilsService.checkAccessRole('usuarios'))
            this.loadUsers();
        else
            this.router.navigate(['/']);
    }

    loadUsers(): void {
        this.showLoader = true;
        this.userService.getUsers().subscribe(
            result => {
                this.showLoader = false;
                this.users = result.body;
            },
            err => {
                this.showLoader = false;
                //console.log('err', err);
            }
        );
    }

    newUserClick(): void {
        this.showNewUser = true;
    }

    onDrawerResult(e: boolean): void {
        this.showNewUser = e;
    }

    onNewUserResult(e: boolean): void {
        if (e) {
            this.loadUsers();
            this.showNewUser = false;
        }
    }

    deleteItem(id: number): void {
        this.userSelected = id;
        EventEmitterService.get('confirmService').emit({
            title: 'Confirmação',
            text: 'Tem certeza que deseja excluir este usuário?',
            action: 'onDeleteUser'
        });
    }

    onDeleteConfirm(data: any): void {
        if (data && this.userSelected) {
            this.showLoader = true;
            this.userService.deleteUser(this.userSelected).subscribe(
                success => this.loadUsers(),
                err => {
                    this.showLoader = false;
                    EventEmitterService.get('alertService').emit({
                        title: 'Ooops!',
                        text: 'Ocorreu um erro ao excluir o usuário. Tente novamente mais tarde.'
                    });
                }
            );
        }
    }

}
