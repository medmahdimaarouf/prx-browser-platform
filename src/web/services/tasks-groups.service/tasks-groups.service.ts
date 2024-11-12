import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Task, TasksGroup } from 'src/web/entities';

@Injectable({
  providedIn: 'root'
})
export class TasksGroupsService {


  constructor(private http: HttpClient) { }

  getTasksGroups(path?: string): Observable<TasksGroup> {
    return this.http.get(`api/groups/${path || ''}`, { responseType: 'json' }).pipe<TasksGroup>(map(res => (res as any).data));
  }

  fetchTasksList(path?: string): Observable<Map<string, Task>> {
    return this.getTasksGroups(path).pipe(map(tasksGroup => {
      const tasksMap = new Map<string, Task>();
      const tasksRetriver = (tasksGroup: any) => {
        if (tasksGroup.tasks) {
          Object.keys(tasksGroup.tasks).forEach((taskPath) => {
            const task: Task = tasksGroup.tasks[taskPath];
            tasksMap.set(task.id, task);
          });
        }
        if (tasksGroup.children) {
          Object.keys(tasksGroup.children).forEach(childPath => {
            tasksRetriver(tasksGroup.children![childPath]);
          });
        }
      };
      tasksRetriver(tasksGroup);
      return tasksMap;
    }));
  }

  runTask(path: string): Observable<any> {
    return this.http.post<any>(`api/groups${path || ''}/workers`, {}, { responseType: 'json' }).pipe(map(res => res.data));
  }
}
