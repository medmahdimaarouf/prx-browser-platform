import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SplitterComponent } from './splitter.component/splitter.component';
import { TreeComponent } from './tree/tree.component';
import { StepperComponent } from './stepper.component/stepper.component';



@NgModule({
  declarations: [
    SplitterComponent,
    TreeComponent,
    StepperComponent,
  ],
  imports: [
    CommonModule
  ],
  exports:[
    SplitterComponent,
    TreeComponent,
    StepperComponent
  ]
})
export class SharedModule { }
