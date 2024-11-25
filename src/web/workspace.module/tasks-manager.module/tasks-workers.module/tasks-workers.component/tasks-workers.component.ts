import { Component, OnInit } from '@angular/core';
import { TaskWorker, WorkerStatus } from 'src/web/entities';
import { WorkersService } from 'src/web/services/workers.service/workers.service';

@Component({
  selector: 'prx-tasks-workers',
  templateUrl: './tasks-workers.component.html',
  styleUrls: ['./tasks-workers.component.scss']
})
export class TasksWorkersComponent implements OnInit {

  workers: Array<TaskWorker> = new Array<TaskWorker>();
  constructor(private workersService: WorkersService) { }

  ngOnInit(): void {
    this.workersService.getWorkers().subscribe((workers: Array<TaskWorker>) => {
      this.workers = workers;
    });
  }

  filterWorkers(status: WorkerStatus): Array<TaskWorker> {
    return this.workers.filter(w => w.status === status)
  }

  onStop(workerId:string): void {
  }

  onRestart(workerId:string): void {
  }

  onTerminate(workerId:string): void {
  }

  onStart(workerId:string): void {

  }
}
