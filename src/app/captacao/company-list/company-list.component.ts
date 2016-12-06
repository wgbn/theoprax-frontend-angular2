import {Component, OnInit, Input} from '@angular/core';

import {CompanyService} from '../company.service';

@Component({
    selector: 'app-company-list',
    templateUrl: './company-list.component.html',
    styleUrls: ['./company-list.component.scss']
})
export class CompanyListComponent implements OnInit {

    @Input() showNewButton: boolean = true;
    @Input() showSearchInput: boolean = true;

    companies: Array<any> = [];
    showLoader: boolean = false;
    showNewCompany: boolean = false;

    constructor(private companyService: CompanyService) { }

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

    keyUp(e: any): void {
        if (e.keyCode == 13) {
            // buscar
        }
    }

}
