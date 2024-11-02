import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TasksWorkerDetailsComponent } from './tasks-worker-details.component/tasks-worker-details.component';
import { TasksWorkersRoutingModule } from './tasks-manager-routing.module';
import { TasksWorkersComponent } from './tasks-workers.component/tasks-workers.component';
import { TabViewModule } from 'primeng/tabview';

@NgModule({
  declarations: [
    TasksWorkerDetailsComponent,
    TasksWorkersComponent
  ],
  imports: [
    CommonModule,
    TabViewModule,
    TasksWorkersRoutingModule
  ]
})
export class TasksWorkersModule { }
