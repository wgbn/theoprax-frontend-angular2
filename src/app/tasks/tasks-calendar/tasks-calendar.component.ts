import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';

@Component({
    selector: 'app-tasks-calendar',
    templateUrl: './tasks-calendar.component.html',
    styleUrls: ['./tasks-calendar.component.scss']
})
export class TasksCalendarComponent implements OnInit {

    id: number;
    showLoader: boolean = false;

    constructor(private route: ActivatedRoute) { }

    ngOnInit() {
        this.id = this.route.parent.snapshot.params['id'];
    }

}
