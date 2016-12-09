import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MaterializeModule } from 'angular2-materialize';

import { SharedModule } from '../shared/shared.module';

import { CompanyService } from './company.service';

import { CapturePageComponent } from './capture-page/capture-page.component';
import { ProjetosListComponent } from './projetos-list/projetos-list.component';
import { CompanyListComponent } from './company-list/company-list.component';
import { ProspeccaoListComponent } from './prospeccao-list/prospeccao-list.component';
import { CompanyNewComponent } from './company-new/company-new.component';

@NgModule({
  imports: [
    CommonModule,
    MaterializeModule,
    SharedModule
  ],
  declarations: [
    CapturePageComponent,
    ProjetosListComponent,
    CompanyListComponent,
    ProspeccaoListComponent,
    CompanyNewComponent
  ],
  providers: [
    CompanyService
  ]
})
export class CaptureModule { }
