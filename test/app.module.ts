import { CommonModule, DataSetAdapter, PrxModule } from "@proxtractor/common";
import { Delay1MTask } from "./delay-1m.task/delay-1m.task";
import { Delay30Task } from "./delay-30.task/delay-30.task";
import { MongoDataSetModule } from "@proxtractor/mongo-dataset";

@PrxModule({
  decalration: [
    Delay30Task,
    Delay1MTask
  ],
  imports: [
    CommonModule,
    MongoDataSetModule.forRoot({
      dbname: "prx-automobile-tn",
      url: "mongodb://app-master:tCJIcCbF5r3lQWk4@ac-xjeanjg-shard-00-00.tljeoq9.mongodb.net:27017,ac-xjeanjg-shard-00-01.tljeoq9.mongodb.net:27017,ac-xjeanjg-shard-00-02.tljeoq9.mongodb.net:27017/?ssl=true&replicaSet=atlas-isac7m-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0",
    })
  ],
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
