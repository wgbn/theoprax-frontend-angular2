import { Component, OnInit } from '@angular/core';

import { EventEmitterService } from '../event-emitter.service';

@Component({
  selector: 'app-alert',
  templateUrl: './alert.component.html',
  styleUrls: ['./alert.component.scss']
})
export class AlertComponent implements OnInit {

  title: string;
  text: string;
  showAlert: boolean = false;

  constructor() {
    EventEmitterService.get('alertService').subscribe(data => {
      this.title = data.title;
      this.text = data.text;

      if (this.title && this.text)
        this.showAlert = true;
      else
        console.error('[ERRO] Faltam parâmetros para exibir o alerta');
    });
  }

  ngOnInit() { }

  closeAlert() {
    this.showAlert = false;
    this.title = '';
    this.text = '';
  }

}
