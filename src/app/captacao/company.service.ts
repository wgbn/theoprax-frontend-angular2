import { Injectable } from '@angular/core';

import { Observable } from 'rxjs';

import { HttpStatusService } from '../shared/http-status.service';

@Injectable()
export class CompanyService {

  constructor(private http: HttpStatusService) { }

  getAllCompanies(): Observable<any> {
    return this.http.get('/company', true);
  }

  getCompaniesByUf(uf: string): Observable<any> {
    return this.http.get('/company?uf=' + uf, true);
  }

  findCompanies(text: string): Observable<any> {
    return this.http.get('/company?q=' + text, true);
  }

}
