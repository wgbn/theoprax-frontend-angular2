import { Injectable } from '@angular/core';

import {Observable} from 'rxjs';

import {HttpStatusService} from '../shared/http-status.service';

@Injectable()
export class ProjectService {

  constructor(private http: HttpStatusService) { }

}
