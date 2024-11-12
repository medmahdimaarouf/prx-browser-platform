import { TaskWorker } from "@proxtractor/core";
import { TaskPayload } from "./task.payload";

export enum WorkerStatus {
  PENDING,
  RUNNING,
  IDLE,
  TERMINATED,
  CRASHED,
}

export class WorkerPayload {
  id: string;
  status: WorkerStatus;
  createdAt: number;
  user: { id: string, username: string };
  task: TaskPayload;

  constructor(taskWorker: TaskWorker) {
    this.id = taskWorker.id;
    this.status = taskWorker.status;
    this.createdAt = taskWorker.createdAt.getTime();
    this.user = taskWorker.user;
    this.task = new TaskPayload(taskWorker.container, taskWorker.template)
  }
}
