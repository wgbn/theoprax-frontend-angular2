import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TextMaskModule } from 'angular2-text-mask';
import { MaterializeModule } from 'angular2-materialize';
import "materialize-css";

import { ActiveButtonDirective } from './directives/active-button.directive';
import { NotFoundPageComponent } from './not-found-page/not-found-page.component';
import { LayoutComponent } from './layout/layout.component';
import { NoLinkDirective } from './directives/no-link.directive';
import { BarraTituloComponent } from './barra-titulo/barra-titulo.component';
import { LoaderComponent } from './loader/loader.component';
import { DrawerComponent } from './drawer/drawer.component';

import { UtilsService } from './utils.service';
import { ItemOptionsComponent } from './item-options/item-options.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TextMaskModule,
        MaterializeModule
    ],
    declarations: [
        ActiveButtonDirective,
        NotFoundPageComponent,
        LayoutComponent,
        NoLinkDirective,
        BarraTituloComponent,
        LoaderComponent,
        DrawerComponent,
        ItemOptionsComponent
    ],
    providers: [
        UtilsService
    ],
    exports: [
        FormsModule,
        ActiveButtonDirective,
        LayoutComponent,
        NoLinkDirective,
        BarraTituloComponent,
        LoaderComponent,
        DrawerComponent   ,
        ItemOptionsComponent     
    ]
})
export class SharedModule { }