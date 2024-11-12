import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { TasksGroup, Task } from 'src/web/entities';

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

  ngOnInit(): void { }

  selectTask(task: Task): void {
    if (this.selection && this.selection.multi) TasksGroupComponent.SELECTED_TASKS.push(task);
    else TasksGroupComponent.SELECTED_TASKS = [task];
    this.select.emit(task);
  }

  isSelectedTask(task: Task): boolean {
    return TasksGroupComponent.SELECTED_TASKS.findIndex(t => t.id === task.id) >= 0;
  }
}
