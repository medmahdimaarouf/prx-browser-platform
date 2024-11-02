import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TasksWorkerDetailsComponent } from "./tasks-worker-details.component/tasks-worker-details.component";
import { TasksWorkersComponent } from "./tasks-workers.component/tasks-workers.component";

const ROUTES: Routes = [
  {
    path: '',
    component: TasksWorkersComponent
  },
  {
    path: ':id',
    component: TasksWorkerDetailsComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(ROUTES)],
  exports: [RouterModule]
})
export class TasksWorkersRoutingModule {

}
