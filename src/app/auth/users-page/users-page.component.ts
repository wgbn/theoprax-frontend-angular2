import { Component, OnInit } from '@angular/core';

import { UserService } from '../user.service';
import { EventEmitterService } from '../../shared/event-emitter.service';
import { MaterializeAction } from 'angular2-materialize';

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

  constructor(private userService: UserService) {
    EventEmitterService.get('onDeleteUser').subscribe(data => this.onDeleteConfirm(data));
  }

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.showLoader = true;
    this.userService.getUsers().subscribe(
      result => {
        this.showLoader = false;
        this.users = result;
      },
      err => {
        this.showLoader = false;
        console.log('err', err);
      }
    );
  }

  newUserClick() {
    this.showNewUser = true;
  }

  onDrawerResult(e) {
    this.showNewUser = e;
  }

  onNewUserResult(e) {
    if (e) {
      this.loadUsers();
      this.showNewUser = false;
    }
  }

  deleteItem(id) {
    this.userSelected = id;
    EventEmitterService.get('confirmService').emit({
      title: 'Confirmação', 
      text: 'Tem certeza que deseja excluir este usuário?',
      action: 'onDeleteUser'
    });
  }

  onDeleteConfirm(data) {
    if (data) {
      this.userService.deleteUser(this.userSelected).subscribe(
        success => this.loadUsers(),
        err => EventEmitterService.get('alertService').emit({
          title: 'Ooops!', 
          text: 'Ocorreu um erro ao excluir o usuário. Tente novamente mais tarde.'
        })
      );
    }
  }

  erro() {
    this.userService.getError().subscribe(
      ok => console.info('ok',ok),
      err => console.info('err',err),
      () => console.info('done')
    );
  }

}
