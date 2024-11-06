import { Component, OnInit } from '@angular/core';
export interface TasksWorker{

}
@Component({
  selector: 'prx-tasks-workers',
  templateUrl: './tasks-workers.component.html',
  styleUrls: ['./tasks-workers.component.scss']
})
export class TasksWorkersComponent implements OnInit {

  workers:Array<TasksWorker> = new Array<TasksWorker>();
  constructor() { }

  ngOnInit(): void {
  }

}
