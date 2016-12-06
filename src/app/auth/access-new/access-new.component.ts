import {Component, OnInit, Output, EventEmitter} from '@angular/core';

import {AccessService} from '../access.service';
import {EventEmitterService} from '../../shared/event-emitter.service';

@Component({
    selector: 'app-access-new',
    templateUrl: './access-new.component.html',
    styleUrls: ['./access-new.component.scss']
})
export class AccessNewComponent implements OnInit {

    access: any = {};
    showLoader: boolean = false;

    @Output() newAccessResult: EventEmitter<any> = new EventEmitter<any>();

    constructor(private accessService: AccessService) { }

    ngOnInit() { }

    saveAccess(): void {
        if (this.access.nome && this.access.descricao) {
            this.showLoader = true;
            this.accessService.saveAccess({ nome: this.access.nome, descricao: this.access.descricao }).subscribe(
                success => {
                    this.showLoader = false;
                    if (success.status == 201){
                        this.access = {};
                        this.newAccessResult.emit(true);
                    }
                },
                err => {
                    this.showLoader = false;
                    console.log(err);
                }
            );
        } else {
            EventEmitterService.get('alertService').emit({
                title: 'Ooops!',
                text: 'Você precisa preencher todos os campos.'
            });
        }
    }

}
