import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { WorkspaceLayoutComponent } from "./workspace-layout.component/workspace-layout.component";
import { AuthentificatedGuard } from "../guards/authentificated.guard/authentificated.guard";


const ROUTES: Routes = [
  {
    path: '',
    component: WorkspaceLayoutComponent,
    canActivate: [AuthentificatedGuard],
    children: [
      {
        path: 'task-manager',
        loadChildren: () => import('./tasks-manager.module/tasks-manager.module').then(m => m.TasksManagerModule)
      },
      {
        path: 'agents',
        loadChildren: () => import('./agents.module/agents.module').then(m => m.AgentsModule)
      }
    ]
  }
]

@NgModule({
  imports: [RouterModule.forChild(ROUTES)],
  exports: [RouterModule]
})
export class WorkspaceRoutingModule { }
