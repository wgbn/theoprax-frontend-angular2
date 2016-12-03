import { Injectable } from '@angular/core';

@Injectable()
export class UtilsService {

  constructor() { }

  checkExpiresToken() {
    let user = sessionStorage.getItem('user');
    let timestamp = user !== null ? moment(JSON.parse(user).timestamp).add(24, 'hours') : null;
    return timestamp.valueOf() < moment().valueOf();
  }

  static checkAccessRole(role: string): boolean {
    let roles = JSON.parse(sessionStorage.getItem('user')).user.papeis;
    let result: boolean = false;

    roles.forEach(r => {
      if (r.access == role) result = true;
    });

    return result;
  }

  static checkCreateRole(role: string): boolean {
    let roles = JSON.parse(sessionStorage.getItem('user')).user.papeis;
    let result: boolean = false;

    roles.forEach(r => {
      if (r.access == role && r.edit == 1) result = true;
    });

    return result;
  }

}
