import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { RouterMap } from '@proxtractor/core';
import * as uuid from "uuid"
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
  public static fromResponse(response: RouterMap): TasksGroup {
    return new TasksGroup({
      children: Array.from(Object.keys(response.children || {}) || [], path => TasksGroup.fromResponse(response.children![path])),
      tasks: Array.from(Object.keys(response.tasks || {}) || [], path => new Task({
        path,
        id: uuid.v6(),
        className: response.tasks[path].className,
        dataSetName: response.tasks[path].dataSetName,
        image: response.tasks[path].image,
        title: response.tasks[path].title,
        description: response.tasks[path].description,
      }))
    });
  }
}
@Component({
  selector: 'prx-tasks-group',
  templateUrl: './tasks-group.component.html',
  styleUrls: ['./tasks-group.component.scss']
})
export class TasksGroupComponent implements OnInit {

  @Input() groups: Array<TasksGroup> = new Array();
  @Input() selection: { multi: boolean } = { multi: false };
  @Output() select: EventEmitter<Task> = new EventEmitter();

  static SELECTED_TASKS: Array<Task> = [];

  constructor() { }

  ngOnInit(): void {

  }

  selectTask(task: Task): void {
    if (this.selection && this.selection.multi) TasksGroupComponent.SELECTED_TASKS.push(task);
    else TasksGroupComponent.SELECTED_TASKS = [task];
    this.select.emit(task);
  }

  isSelectedTask(task: Task): boolean {
    return TasksGroupComponent.SELECTED_TASKS.findIndex(t => t.id === task.id) >= 0;
  }
}
