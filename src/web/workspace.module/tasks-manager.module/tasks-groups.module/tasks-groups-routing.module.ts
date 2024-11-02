import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TasksGroupsLayoutComponent } from "./tasks-groups-layout.component/tasks-groups-layout.component";

const ROUTES: Routes = [
  {
    path: '',
    component: TasksGroupsLayoutComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(ROUTES)],
  exports: [RouterModule]
})
export class TasksGroupsRoutingModule { }
