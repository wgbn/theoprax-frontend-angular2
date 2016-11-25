import { Injectable } from '@angular/core';

@Injectable()
export class UtilsService {

  constructor() { }

  checkExpiresToken() {
    let user = sessionStorage.getItem('user');
    let timestamp = user !== null ? moment(JSON.parse(user).timestamp).add(24, 'hours') : null;
    return timestamp.valueOf() < moment().valueOf();
  }

}
