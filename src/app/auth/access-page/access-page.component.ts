import {Component, OnInit} from '@angular/core';

import { EventEmitterService } from '../../shared/event-emitter.service';
import { AccessService } from '../access.service';

@Component({
    selector: 'app-access-page',
    templateUrl: './access-page.component.html',
    styleUrls: ['./access-page.component.scss']
})
export class AccessPageComponent implements OnInit {

    showLoader: boolean = false;
    showNewAccess: boolean = false;
    accesses: Array<any> = [];
    accessSelected: number;

    constructor(private accessService: AccessService) {
        EventEmitterService.get('onDeleteAccess').subscribe(data => this.onDeleteConfirm(data));
    }

    ngOnInit() {
        this.loadAccesses();
    }

    loadAccesses(): void {
        this.showLoader = true;
        this.accessService.getAccessses().subscribe(
            success => {
                this.showLoader = false;
                this.accesses = success.body.accesses;
            },
            err => {
                this.showLoader = false;
                console.log(err);
            }
        );
    }

    newAccessClick(): void {
        this.showNewAccess = true;
    }

    deleteItem(id): void {
        this.accessSelected = id;
        EventEmitterService.get('confirmService').emit({
            title: 'Confirmação',
            text: 'Tem certeza que deseja excluir este acesso?',
            action: 'onDeleteAccess'
        });
    }

    onDeleteConfirm(data: any): void {
        if (data && this.accessSelected) {
            this.showLoader = true;
            this.accessService.deleteAccess(this.accessSelected).subscribe(
                success => this.loadAccesses(),
                err => {
                    this.showLoader = false;
                    EventEmitterService.get('alertService').emit({
                        title: 'Ooops!',
                        text: 'Ocorreu um erro ao excluir o acesso. Tente novamente mais tarde.'
                    });
                }
            );
        }
    }

    onDrawerResult(e: boolean): void {
        this.showNewAccess = e;
    }

    onNewAccessResult(e: boolean): void {
        this.showNewAccess = false;
        this.loadAccesses();
    }

}
