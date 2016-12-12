import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
    selector: 'app-project-page',
    templateUrl: './project-page.component.html',
    styleUrls: ['./project-page.component.scss']
})
export class ProjectPageComponent implements OnInit {

    id: number;
    showLoader: boolean = false;

    constructor(private route: ActivatedRoute, private router: Router) { }

    ngOnInit() {
        this.id = this.route.snapshot.params['id'];
    }

    tabClick(tab: string): void {
        this.router.navigate(['project/' + this.id + '/' + tab]);
    }

    tasksClick(): void {
        this.router.navigate(['tasks', this.id]);
    }

}
