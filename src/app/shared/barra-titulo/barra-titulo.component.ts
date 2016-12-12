import {Component, OnInit, Input} from '@angular/core';
import {Location} from '@angular/common';
import {Router} from '@angular/router';

@Component({
    selector: 'app-barra-titulo',
    templateUrl: './barra-titulo.component.html',
    styleUrls: ['./barra-titulo.component.scss']
})
export class BarraTituloComponent implements OnInit {

    @Input() title: string;
    @Input() returnUrl: string = null;

    constructor(private location: Location, private router: Router) { }

    ngOnInit() { }

    return() {
        if (this.returnUrl === null)
            this.location.back();
        else
            this.router.navigate([this.returnUrl]);
    }

}
