import {Injectable} from '@angular/core';
import {Router} from '@angular/router';
import {Http, Response, Headers, RequestOptions} from '@angular/http';

import {Observable} from 'rxjs';

import {EventEmitterService} from './event-emitter.service';

@Injectable()
export class HttpStatusService {

    private url: string = 'http://api.sgtp.tk/api';
    private headers: Headers = new Headers();

    constructor(private router: Router,
                private http: Http) {
        this.registerSubscribers();
    }

    private registerSubscribers(): void {
        EventEmitterService.get('onReLogin').subscribe(
            (data) => {
                if (data) {
                    sessionStorage.clear();
                    this.router.navigate(['/login']);
                }
            });
    }

    private getToken() {
        let user = sessionStorage.getItem('user');
        if (user === null || !JSON.parse(user).token) this.router.navigate(['/login']);
        else return JSON.parse(user).token;
    }

    private getOptions(): RequestOptions {
        return new RequestOptions({headers: this.headers});
    }

    private getHeader() {
        this.headers.append('Content-Type', 'application/json');
        this.headers.delete('Authorization');
    }

    private getHeaderWithAuth() {
        this.headers.append('Authorization', 'Bearer ' + this.getToken());
    }

    private handleSuccess(success: Response | any) {
        let body = {};

        if (success.status) {

            switch (success.status) {
                case 200:
                    body = success.json() || {};
                    break;

                case 201:
                case 202:
                case 204:
                case 205:
                case 206:
                case 207:
                    // nada
                    break;
            }

        }

        let res = {status: success.status, statusText: success.statusText, body: body || {}};
        return res;
    }

    private handleError(error: Response | any) {
        this.checkStatus(error);

        let errMsg = (error.message) ? error.message : error.status ? `${error.status} - ${error.statusText}` : 'Server error';
        let errObj = {
            error: errMsg,
            status: error.status ? error.status : 0,
            statusText: error.statusText ? error.statusText : ''
        };

        return Observable.throw(errObj);
    }

    checkStatus(res: Response | any) {
        if (res.status && res.status > 207) {

            let body = res.json();
            if (body) {

                switch (res.status) {
                    case 401:
                        if (body.message == 'Unauthorized') {
                            console.log(body.message);
                            EventEmitterService.get('alertService').emit({
                                title: 'Oops!',
                                text: 'E-mail ou senha inválidos.'
                            });
                        }
                        break;

                    case 500:
                        if (body.message == 'Token has expired') {
                            console.log(body.message);
                            EventEmitterService.get('confirmService').emit({
                                title: 'Erro',
                                text: 'Sua sessão expirou. Deseja refazer seu login para continuar?',
                                action: 'onReLogin'
                            });
                        }
                        break;
                }

            }
        }
    }

    get(url: string, auth?: boolean): Observable<any> {
        auth = auth || false;

        this.getHeader();
        if (auth) this.getHeaderWithAuth();

        return this.http.get(this.url + url, this.getOptions())
            .map(res => this.handleSuccess(res))
            .catch(err => this.handleError(err));
    }

    delete(url: string, auth?: boolean): Observable<any> {
        auth = auth || false;

        this.getHeader();
        if (auth) this.getHeaderWithAuth();

        return this.http.delete(this.url + url, this.getOptions())
            .map(res => this.handleSuccess(res))
            .catch(err => this.handleError(err));
    }

    post(url: string, data: any, auth?: boolean): Observable<any> {
        auth = auth || false;

        this.getHeader();
        if (auth) this.getHeaderWithAuth();

        return this.http.post(this.url + url, data, this.getOptions())
            .map(res => this.handleSuccess(res))
            .catch(err => this.handleError(err));
    }

    put(url: string, data: any, auth?: boolean): Observable<any> {
        auth = auth || false;

        this.getHeader();
        if (auth) this.getHeaderWithAuth();

        return this.http.put(this.url + url, data, this.getOptions())
            .map(res => this.handleSuccess(res))
            .catch(err => this.handleError(err));
    }

}
