import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TasksManagerRoutingModule } from './tasks-manager-routing.module';
import { RunTaskComponent } from './run-task.component/run-task.component';
import { SharedModule } from 'src/web/shared.module/shared.module';

@NgModule({
  declarations: [
    RunTaskComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    TasksManagerRoutingModule
  ]
})
export class TasksManagerModule { }
