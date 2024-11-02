import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AgentsLayoutComponent } from './agents-layout.component/agents-layout.component';

const routes: Routes = [
  {
    path: '',
    component: AgentsLayoutComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AgentsRoutingModule { }
