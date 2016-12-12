import {Component, OnInit} from '@angular/core';

import {ProjectService} from '../project.service';

@Component({
    selector: 'app-projects-page',
    templateUrl: './projects-page.component.html',
    styleUrls: ['./projects-page.component.scss']
})
export class ProjectsPageComponent implements OnInit {

    projects: Array<any> = [];
    showLoader: boolean = false;

    private user: any = null;

    constructor(private projectService: ProjectService) {
        /*this.projects = [
            {
                nome: 'projeto teste',
                company: 'empresa teste',
                contact: 'john snow',
                id: 5
            }
        ];*/
        this.user = JSON.parse(sessionStorage.getItem('user'));
    }

    ngOnInit() {
        this.loadProjects();
    }

    loadProjects(): void {
        if (this.user !== null) {
            this.showLoader = true;
            this.projectService.getProjectsByUser(this.user.user.id).subscribe(
                projects => {
                    this.showLoader = false;
                    this.projects = projects.body.user.projects;
                },
                err => {
                    this.showLoader = false;
                    console.log(err);
                }
            );
        }
    }

}
