import {Injectable} from '@angular/core';

import {Observable} from 'rxjs';

import {HttpStatusService} from '../shared/http-status.service';

@Injectable()
export class CompanyService {

    constructor(private http: HttpStatusService) {
    }

    getAllCompanies(): Observable<any> {
        return this.http.get('/company', true);
    }

    getCompaniesByUf(uf: string): Observable<any> {
        return this.http.get('/company?uf=' + uf, true);
    }

    findCompanies(text: string): Observable<any> {
        return this.http.get('/company?q=' + text, true);
    }

    getContacts(id: number): Observable<any> {
        return this.http.get('/company/' + id + '/contact', true);
    }

    saveCompany(company: any): Observable<any> {
        return this.http.post('/company', company, true);
    }

    saveContact(contact: any): Observable<any> {
        return this.http.post('/company/contact', contact, true);
    }

    deleteCompany(id: number): Observable<any> {
        return this.http.delete('/company/' + id, true);
    }

    deleteContact(id: number): Observable<any> {
        return this.http.delete('/company/contact/' + id, true);
    }

}
