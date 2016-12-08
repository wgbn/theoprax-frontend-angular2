import {Component, OnInit, Input} from '@angular/core';

import {CompanyService} from '../company.service';
import {EventEmitterService} from '../../shared/event-emitter.service';

@Component({
    selector: 'app-company-list',
    templateUrl: './company-list.component.html',
    styleUrls: ['./company-list.component.scss']
})
export class CompanyListComponent implements OnInit {

    @Input() showNewButton: boolean = true;
    @Input() showSearchInput: boolean = true;

    companies: Array<any> = [];
    companySelected: number;
    showLoader: boolean = false;
    showNewCompany: boolean = false;

    constructor(private companyService: CompanyService) {
        EventEmitterService.get('onDeleteCompany').subscribe(data => this.onDeleteCompany(data));
    }

    ngOnInit() {
        this.loadCompanies();
    }

    private loadCompanies(): void {
        this.showLoader = true;

        this.companyService.getAllCompanies().subscribe(
            companies => {
                this.showLoader = false;
                this.companies = companies.body;
            },
            err => {
                this.showLoader = false;
                console.log(err);
            }
        );
    }

    onDrawerResult(result: boolean): void {
        this.showNewCompany = result;
    }

    newCompanyClick(): void {
        this.showNewCompany = true;
    }

    deleteCompany(id: number): void {
        this.companySelected = id;
        EventEmitterService.get('confirmService').emit({
            title: 'Confirmação',
            text: 'Tem certeza que deseja excluir esta empresa?',
            action: 'onDeleteCompany'
        });
    }

    onDeleteCompany(data: any): void {
        if (data && this.companySelected) {
            this.showLoader = true;
            this.companyService.deleteCompany(this.companySelected).subscribe(
                success => {
                    console.log(success);
                    this.showLoader = false;
                    this.loadCompanies();
                },
                err => {
                    this.showLoader = false;
                    console.log(err);
                }
            );
        }
    }

    keyUp(e: any): void {
        if (e.keyCode == 13) {
            // buscar
        }
    }

    onNewCompanyResult(e: any): void {
        if (e) {
            this.loadCompanies();
            this.showNewCompany = false;
        }
    }

}
