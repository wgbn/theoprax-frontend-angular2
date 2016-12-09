import { Component, OnInit } from '@angular/core';
import {Router} from '@angular/router';

import {UtilsService} from '../../shared/utils.service';

@Component({
  selector: 'app-capture-page',
  templateUrl: './capture-page.component.html',
  styleUrls: ['./capture-page.component.scss']
})
export class CapturePageComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
    if (!UtilsService.checkAccessRole('empresas') || !UtilsService.checkAccessRole('prospectos'))
        this.router.navigate(['/']);
  }

}
