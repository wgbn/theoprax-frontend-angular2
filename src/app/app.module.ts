import {BrowserModule} from '@angular/platform-browser';
import {NgModule} from '@angular/core';
//import {RouterModule} from '@angular/router';

import {AppComponent} from './app.component';
import {CoreModule} from './core/core.module';
import {routing, appRoutingProviders} from './app.routes';

@NgModule({
    declarations: [
        AppComponent
    ],
    imports: [
        BrowserModule,
        CoreModule,
        routing
    ],
    exports: [
        //RouterModule
    ],
    providers: [],
    bootstrap: [AppComponent]
})
export class AppModule {
}
