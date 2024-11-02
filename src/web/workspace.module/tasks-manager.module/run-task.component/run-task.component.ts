import { Component, OnInit } from '@angular/core';
import { StepperProgressBarItem } from 'src/web/shared.module/stepper.component/stepper.component';

@Component({
  selector: 'prx-run-task',
  templateUrl: './run-task.component.html',
  styleUrls: ['./run-task.component.scss']
})
export class RunTaskComponent implements OnInit {

  steps :Array<StepperProgressBarItem<any>>= [
    {
      label:'dsfd'
    },
    {
      label:'dsfd'
    },
    {
      label:'dsfd'
    }
  ]
  constructor() { }

  ngOnInit(): void {
  }

}
