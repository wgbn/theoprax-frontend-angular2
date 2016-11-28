import { Component, OnInit } from '@angular/core';

import { EventEmitterService } from '../event-emitter.service';

@Component({
  selector: 'app-confirm',
  templateUrl: './confirm.component.html',
  styleUrls: ['./confirm.component.scss']
})
export class ConfirmComponent implements OnInit {

  title: string;
  text: string;
  action: string;
  showConfirm: boolean = false;

  constructor() {
    EventEmitterService.get('confirmService').subscribe(data => {
      this.title = data.title;
      this.text = data.text;
      this.action = data.action;

      if (this.title && this.text && this.action)
        this.showConfirm = true;
      else
        console.error('[ERRO] Faltam parâmetros para exibir a caixa de confirmação');
    });
  }

  ngOnInit() { }

  yesClick() {
    EventEmitterService.get(this.action).emit(true);
    this.setNull();
  }

  noClick() {
    EventEmitterService.get(this.action).emit(false);
    this.setNull();
  }

  setNull() {
    this.showConfirm = false;
    this.title = '';
    this.text = '';
    this.action = '';
  }

}
