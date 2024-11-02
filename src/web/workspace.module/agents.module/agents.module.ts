import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgentsRoutingModule } from './agent-routing.module';
import { AgentsLayoutComponent } from './agents-layout.component/agents-layout.component';



@NgModule({
  declarations: [
    AgentsLayoutComponent
  ],
  imports: [
    CommonModule,
    AgentsRoutingModule
  ]
})
export class AgentsModule { }
