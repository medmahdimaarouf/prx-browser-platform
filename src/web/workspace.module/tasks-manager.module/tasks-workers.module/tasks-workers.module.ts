import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TasksWorkerDetailsComponent } from './tasks-worker-details.component/tasks-worker-details.component';
import { TasksWorkersRoutingModule } from './tasks-manager-routing.module';
import { TasksWorkersComponent } from './tasks-workers.component/tasks-workers.component';
import { TabViewModule } from 'primeng/tabview';
import { WorkerLoggerComponent } from './worker-logger.component/worker-logger.component';
import { TaskWorkerDatasetComponent } from './task-worker-dataset.component/task-worker-dataset.component';
import { DatasetDatatableViewComponent } from './dataset-datatable-view.component/dataset-datatable-view.component';
import { DatasetObjectsViewComponent } from './dataset-objects-view.component/dataset-objects-view.component';
import { NgxJsonViewerModule } from 'ngx-json-viewer';

@NgModule({
  declarations: [
    TasksWorkerDetailsComponent,
    TasksWorkersComponent,
    WorkerLoggerComponent,
    TaskWorkerDatasetComponent,
    DatasetDatatableViewComponent,
    DatasetObjectsViewComponent
  ],
  imports: [
    CommonModule,
    TabViewModule,
    NgxJsonViewerModule,
    TasksWorkersRoutingModule
  ]
})
export class TasksWorkersModule { }
