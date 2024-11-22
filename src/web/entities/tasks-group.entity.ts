import { Task } from "./task.entity";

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
