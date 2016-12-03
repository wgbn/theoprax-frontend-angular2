import { Component, OnInit } from '@angular/core';
import {Router} from '@angular/router';

import {UtilsService} from '../../shared/utils.service';

@Component({
  selector: 'app-captacao-page',
  templateUrl: './captacao-page.component.html',
  styleUrls: ['./captacao-page.component.scss']
})
export class CaptacaoPageComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
    if (!UtilsService.checkAccessRole('empresas') || !UtilsService.checkAccessRole('prospectos'))
        this.router.navigate(['/']);
  }

}
