import {Component, OnInit} from '@angular/core';

@Component({
    selector: 'app-projects-page',
    templateUrl: './projects-page.component.html',
    styleUrls: ['./projects-page.component.scss']
})
export class ProjectsPageComponent implements OnInit {

    projects: Array<any> = [];

    constructor() {
        this.projects = [
            {
                nome: 'projeto teste',
                company: 'empresa teste',
                contact: 'john snow',
                id: 5
            }
        ];
    }

    ngOnInit() { }

}
