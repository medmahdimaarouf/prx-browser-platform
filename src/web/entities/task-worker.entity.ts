import { Task } from "./task.entity";

export enum WorkerStatus {
  PENDING,
  RUNNING,
  IDLE,
  TERMINATED,
  CRASHED,
}

export class TaskWorker {
  id: string;
  status: number;
  createdAt: Date;
  user: { id: string, username: string };
  task: Task;

  constructor(other?: Partial<TaskWorker>) {
    this.id = other?.id || '';
    this.status = other?.status || WorkerStatus.PENDING;
    this.createdAt = other?.createdAt || new Date();
    this.user = other?.user || { id: '', username: '' };
    this.task = new Task(other?.task);
  }
}
