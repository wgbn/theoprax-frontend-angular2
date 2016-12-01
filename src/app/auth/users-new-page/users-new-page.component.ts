import {Component, OnInit, Output, EventEmitter} from '@angular/core';

import {UserService} from '../user.service';
import {RoleService} from '../role.service';
import {EventEmitterService} from '../../shared/event-emitter.service';

@Component({
    selector: 'app-users-new-page',
    templateUrl: './users-new-page.component.html',
    styleUrls: ['./users-new-page.component.scss']
})
export class UsersNewPageComponent implements OnInit {

    user: any = {};
    roles: Array<any> = [];
    userRoles: Array<any> = [];
    showLoader: boolean = false;
    showUserForm: boolean = true;

    @Output() newUserResult: EventEmitter<any> = new EventEmitter<any>();

    constructor(private roleService: RoleService,
                private userService: UserService,
                //private router: Router
    ) { }

    ngOnInit(): void {
        this.roleService.getRoles().subscribe(
            result => this.roles = result.body.roles,
            //err => console.log('deu erro', err)
        );
    }

    roleClick(id: number): void {
        if (this.userRoles.indexOf(id) == -1) {
            this.userRoles.push(id);
        } else {
            this.userRoles.splice(this.userRoles.indexOf(id), 1);
        }
    }

    saveUser(): void {
        if (this.user.nome && this.user.password && this.user.email && this.userRoles.length > 0) {
            this.showLoader = true;

            this.user.roles = this.userRoles;

            this.userService.saveUser(this.user).subscribe(
                result => {
                    this.showLoader = false;
                    if (result.status && result.status == 201) {
                        this.newUserResult.emit(true);
                        this.user = {};
                        this.userRoles = [];
                    }
                },
                err => {
                    //console.log(err);
                    this.showLoader = false;
                }
            );
        }
    }

    showRoles() {
        if (this.user.nome && this.user.password && this.user.email) {
            this.showUserForm = false;
        } else {
            EventEmitterService.get('alertService').emit({
                title: 'Ooops!',
                text: 'Você precisa preencher todos os campos.'
            });
        }
    }

}
