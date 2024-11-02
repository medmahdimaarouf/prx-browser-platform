import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { RunTaskComponent } from "./run-task.component/run-task.component";

const ROUTES: Routes = [
  {
    path: '',
    loadChildren: () => import('./tasks-groups.module/tasks-groups.module').then(m => m.TasksGroupsModule)
  },
  {
    path:'workers',
    loadChildren: () => import('./tasks-workers.module/tasks-workers.module').then(m => m.TasksWorkersModule)
  },
  {
    path: ':taskId/run',
    component: RunTaskComponent,
    data: {
      title: 'Run Task'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(ROUTES)]
  , exports: [RouterModule]
})
export class TasksManagerRoutingModule {

}
