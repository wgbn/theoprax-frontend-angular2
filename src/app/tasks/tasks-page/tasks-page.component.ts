import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
    selector: 'app-tasks',
    templateUrl: './tasks-page.component.html',
    styleUrls: ['./tasks-page.component.scss']
})
export class TasksPageComponent implements OnInit {

    id: number;
    showLoader: boolean = false;

    constructor(private route: ActivatedRoute, private router: Router) { }

    ngOnInit() {
        this.id = this.route.snapshot.params['id'];
    }

    tabClick(tab: string): void {
        this.router.navigate(['tasks/' + this.id + '/' + tab]);
    }

}
