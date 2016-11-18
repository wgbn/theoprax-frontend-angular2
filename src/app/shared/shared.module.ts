import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TextMaskModule } from 'angular2-text-mask';
import { MaterializeModule } from 'angular2-materialize';
import "materialize-css";

import { ActiveButtonDirective } from './directives/active-button.directive';
import { NotFoundPageComponent } from './not-found-page/not-found-page.component';
import { LayoutComponent } from './layout/layout.component';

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
        LayoutComponent
    ],
    providers: [
        /* serviços */
    ],
    exports: [
        FormsModule,
        ActiveButtonDirective,
        LayoutComponent
    ]
})
export class SharedModule { }