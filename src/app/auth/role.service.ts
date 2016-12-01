import {Injectable} from '@angular/core';

import {Observable} from 'rxjs/Observable';

import {HttpStatusService} from '../shared/http-status.service';
import {Role} from './auth.models';

@Injectable()
export class RoleService {

    constructor(private http: HttpStatusService) { }

    getRoles(): Observable<any> {
        return this.http.get('/role', true);
    }

    saveRole(role): Observable<any> {
        return this.http.post('/role', role, true);
    }

    deleteRole(id: number): Observable<any> {
        return this.http.delete('/role/' + id, true);
    }

}
