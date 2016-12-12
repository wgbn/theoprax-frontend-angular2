import {Injectable} from '@angular/core';

import {Observable} from 'rxjs';

import {HttpStatusService} from '../shared/http-status.service';

@Injectable()
export class ProjectService {

    constructor(private http: HttpStatusService) { }

    getProjectsByUser(id: number): Observable<any> {
        return this.http.get('/user/' + id + '/projects', true);
    }

}
