import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TaskWorker } from 'src/web/entities';
import { WorkersService } from 'src/web/services/workers.service/workers.service';

@Component({
  selector: 'prx-tasks-worker-details',
  templateUrl: './tasks-worker-details.component.html',
  styleUrls: ['./tasks-worker-details.component.scss']
})
export class TasksWorkerDetailsComponent implements OnInit {

  worker!: TaskWorker;
  activeWorkerTabIndex:number = 0;
  constructor(private workersService: WorkersService, private activatedRoute: ActivatedRoute) { }

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe(params => {
      const id = params.get('id')!;
      this.workersService.getWorkerById(id).subscribe(worker => {
        this.worker = new TaskWorker(worker);
      })
    })
  }

}
