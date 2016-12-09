import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';

@Component({
    selector: 'app-tasks-graph',
    templateUrl: './tasks-graph.component.html',
    styleUrls: ['./tasks-graph.component.scss']
})
export class TasksGraphComponent implements OnInit {

    id: number;
    showLoader: boolean = false;

    constructor(private route: ActivatedRoute) { }

    ngOnInit() {
        this.id = this.route.parent.snapshot.params['id'];
    }

}
