import { Component, OnInit } from '@angular/core';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-tasks-list',
  templateUrl: './tasks-list.component.html',
  styleUrls: ['./tasks-list.component.scss']
})
export class TasksListComponent implements OnInit {

    id: number;
    showLoader: boolean = false;
    showNewTask: boolean = false;

    constructor(private route: ActivatedRoute) { }

    ngOnInit() {
        this.id = this.route.parent.snapshot.params['id'];
    }

    addTaskClick(): void {
        this.showNewTask = true;
    }

    onDrawerResult(e: any): void {
        //
    }

}
