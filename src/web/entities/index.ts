export class Task {
  id: string;
  path: string;
  title: string;
  description: string;
  version: string;
  dataSetName: string;
  image: string;
  className: string;

  constructor(other?: Partial<Task>) {
    this.id = other?.id || Date.now().toString();
    this.path = other?.path || '';
    this.title = other?.title || '';
    this.description = other?.description || '';
    this.version = other?.version || '';
    this.dataSetName = other?.dataSetName || '';
    this.image = other?.image || '';
    this.className = other?.className || '';
  }
}

export class TasksGroup {
  path: string;
  id: string;
  children: Array<TasksGroup>;
  tasks: Array<Task>;

  constructor(other?: Partial<TasksGroup>) {
    this.id = other?.id || Date.now().toString();
    this.path = other?.path || 'Root';
    this.children = other?.children || new Array();
    this.tasks = other?.tasks || new Array();
  }
  public static fromResponse(response: any): TasksGroup {
    return new TasksGroup({
      children: Array.from(Object.keys(response.children || {}) || [], path => TasksGroup.fromResponse(response.children![path])),
      tasks: Array.from(Object.keys(response.tasks || {}) || [], path => new Task(response.tasks[path]))
    });
  }
}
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

export class WorkerLogMessage {
  index: number;
  message: string;
  constructor(other?: Partial<WorkerLogMessage>) {
    this.index = other?.index || 0;
    this.message = other?.message || '';
  }
}

export type WorkerLog = Set<WorkerLogMessage>;
