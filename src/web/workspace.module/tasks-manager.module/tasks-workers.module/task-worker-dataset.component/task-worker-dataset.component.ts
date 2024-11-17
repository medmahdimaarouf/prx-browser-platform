import { Component, Input, OnInit } from '@angular/core';
import { WorkersService } from 'src/web/services/workers.service/workers.service';

@Component({
  selector: 'prx-task-worker-dataset',
  templateUrl: './task-worker-dataset.component.html',
  styleUrls: ['./task-worker-dataset.component.scss']
})
export class TaskWorkerDatasetComponent implements OnInit {
  @Input() workerId!: string;
  data: any[] = []
  isLoading: boolean = false;

  viewMode: 'TABLE' | 'OBJECT' = 'OBJECT';

  constructor(private workersService: WorkersService) { }

  ngOnInit(): void {
    this.loadData();
  }


  loadData(): void {
    this.isLoading = true;
    this.workersService.dataSet(this.workerId).subscribe(data => {
      this.data = data;
      this.isLoading = false;
    });
  }

  onRefresh(): void {
    this.loadData();
  }

}
