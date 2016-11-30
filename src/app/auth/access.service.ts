import { Injectable } from '@angular/core';

import { Observable } from 'rxjs/Observable';

import { HttpStatusService } from '../shared/http-status.service';

@Injectable()
export class AccessService {

  constructor(private http: HttpStatusService) { }

  getAccessses(): Observable<any> {
      return this.http.get('/access', true);
  }

  saveAccess(access: any): Observable<any> {
      return this.http.post('/access', access, true);
  }

  deleteAccess(id: number): Observable<any> {
      return this.http.delete('/access/' + id, true);
  }

}
