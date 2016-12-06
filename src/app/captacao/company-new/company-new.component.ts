import {Component, OnInit} from '@angular/core';

import {EventEmitterService} from '../../shared/event-emitter.service';

@Component({
    selector: 'app-company-new',
    templateUrl: './company-new.component.html',
    styleUrls: ['./company-new.component.scss']
})
export class CompanyNewComponent implements OnInit {

    company: any = {};
    showLoader: boolean = false;
    showCompanyForm: boolean = true;

    constructor() { }

    ngOnInit(): void { }

    saveCompany(): void {
        if (this.company.nome_fantasia && this.company.cnpj) {
            this.showCompanyForm = false;
        } else {
            EventEmitterService.get('alertService').emit({
                title: 'Ooops!',
                text: 'Você precisa preencher pelo menos o Nome Fantasia e o CNPJ.'
            });
        }
    }

}
