import {Component, OnInit, Output, EventEmitter} from '@angular/core';

import {EventEmitterService} from '../../shared/event-emitter.service';
import {CompanyService} from '../company.service';

@Component({
    selector: 'app-company-new',
    templateUrl: './company-new.component.html',
    styleUrls: ['./company-new.component.scss']
})
export class CompanyNewComponent implements OnInit {

    company: any = {};
    contact: any = {};
    contacts: Array<any> = [];
    showLoader: boolean = false;
    showCompanyForm: boolean = true;
    showContactForm: boolean = false;

    @Output() newCompanyResult: EventEmitter<any> = new EventEmitter<any>();

    constructor(private companyService: CompanyService) { }

    ngOnInit(): void { }

    saveCompany(): void {
        if (this.company.nome_fantasia && this.company.cnpj) {

            this.showLoader = true;

            this.companyService.saveCompany(this.company).subscribe(
                success => {
                    this.company = success.body.company;

                    this.companyService.getContacts(this.company.id).subscribe(
                        contacts => {
                            this.showLoader = false;
                            this.contacts = contacts.body;
                            this.showCompanyForm = false;
                        },
                        contactErr => {
                            this.showLoader = false;
                            this.showAlert('Erro!', 'Não foi possível carregar os contatos');
                            console.log(contactErr);
                        }
                    )
                },
                err => {
                    this.showLoader = false;
                    this.showAlert('Erro!', 'Não foi possível cadastrar a empresa');
                    console.log(err);
                }
            );

        } else {
            this.showAlert('Ooops!', 'Você precisa preencher pelo menos o Nome Fantasia e o CNPJ.');
        }
    }

    saveContact(): void {
        if (this.contact.nome && this.contact.email && this.company.id) {

            this.showLoader = true;
            this.contact.company_id = this.company.id;

            this.companyService.saveContact(this.contact).subscribe(
                success => {console.log(success);
                    this.showLoader = false;
                    this.contacts.push(success.body.company_contact);
                    this.showContactForm = false;
                    this.contact = {};
                },
                errCotact => {
                    this.showLoader = false;
                    this.showAlert('Erro!', 'Não foi possível adicionar o contato');
                    console.log(errCotact);
                }
            );

        } else {
            this.showLoader = false;
            this.showAlert('Ooops!', 'Você precisa preencher pelo menos o Nome e o E-mail');
        }
    }

    cancelContact(): void {
        this.showContactForm = false;
    }

    addContact(): void {
        this.showContactForm = true;
    }

    finish(): void {
        this.newCompanyResult.emit(true);
    }

    private showAlert(title: string, text:string): void {
        EventEmitterService.get('alertService').emit({
            title: title,
            text: text
        });
    }

}
