import { Action, ActionObservable, CommonModule, PrxAction, PrxModule, TaskContext } from "@proxtractor/common";
import { Delay30Task } from "./delay-30.task/delay-30.task";
import { Delay1MTask } from "./delay-1m.task/delay-1m.task";

@PrxModule({
  decalration: [
    Delay30Task,
    Delay1MTask
  ],
  imports: [CommonModule],
  router: {
    path: '/',
    tasks: [
      {
        path: 'delay-30',
        task: Delay30Task
      },
      {
        path: 'delay-1m',
        task: Delay1MTask
      }
    ]
  }
})
export class AppModule {
}
