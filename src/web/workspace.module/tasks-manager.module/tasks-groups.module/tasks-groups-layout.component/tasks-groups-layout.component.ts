import { Component, Input, OnInit } from '@angular/core';
import { TreeNode } from 'primeng/api';
import { TasksGroup, Task } from '../tasks-group.component/tasks-group.component';
import { TasksGroupsService } from 'src/web/services/tasks-groups.service/tasks-groups.service';
import { RouterMap } from '@proxtractor/core';

@Component({
  selector: 'prx-tasks-groups-layout',
  templateUrl: './tasks-groups-layout.component.html',
  styleUrls: ['./tasks-groups-layout.component.scss']
})
export class TasksGroupsLayoutComponent implements OnInit {
  @Input() groups: Array<TasksGroup> = new Array();
  selectedTask: Task | undefined = undefined;
  constructor(private tasksGroupsService: TasksGroupsService) { }

  ngOnInit(): void {
    /*
    this.groups = [
      {
        id: '1',
        path: '/tasks',
        title: 'Tasks',
        children: [
          {
            id: '1',
            path: '/tasks',
            title: 'Tasks',
            children: [],
            tasks: [
              {
                id: '1',
                path: '/tasks/task1',
                title: 'Task 1'
              },
              {
                id: '2',
                path: '/tasks/task2',
                title: 'Task 2'
              }
            ]
          },
          {
            id: '2',
            path: '/projects',
            title: 'Projects',
            children: [],
            tasks: [
              {
                id: '3',
                path: '/projects/project1',
                title: 'Project 1'
              },
              {
                id: '4',
                path: '/projects/project2',
                title: 'Project 2'
              }
            ]
          }
        ],
        tasks: [
          {
            id: '1',
            path: '/tasks/task1',
            title: 'Task 1'
          },
          {
            id: '2',
            path: '/tasks/task2',
            title: 'Task 2'
          }
        ]
      },
      {
        id: '2',
        path: '/projects',
        title: 'Projects',
        children: [
          {
            id: '1',
            path: '/tasks',
            title: 'Tasks',
            children: [
              {
                id: '1',
                path: '/tasks',
                title: 'Tasks',
                children: [],
                tasks: [
                  {
                    id: '1',
                    path: '/tasks/task1',
                    title: 'Task 1'
                  },
                  {
                    id: '2',
                    path: '/tasks/task2',
                    title: 'Task ttile of mukti'
                  }
                ]
              },
              {
                id: '2',
                path: '/projects',
                title: 'Projects',
                children: [],
                tasks: [
                  {
                    id: '3',
                    path: '/projects/project1',
                    title: 'Project 1'
                  },
                  {
                    id: '4',
                    path: '/projects/project2',
                    title: 'Project 2'
                  }
                ]
              }
            ],
            tasks: [
              {
                id: '1',
                path: '/tasks/task1',
                title: 'Task 1'
              },
              {
                id: '2',
                path: '/tasks/task2',
                title: 'Task 2'
              }
            ]
          },
          {
            id: '2',
            path: '/projects',
            title: 'Projects',
            children: [],
            tasks: [
              {
                id: '3',
                path: '/projects/project1',
                title: 'Project 1'
              },
              {
                id: '4',
                path: '/projects/project2',
                title: 'Project 2'
              }
            ]
          }
        ],
        tasks: [
          {
            id: '3',
            path: '/projects/project1',
            title: 'Project 1'
          },
          {
            id: '4',
            path: '/projects/project2',
            title: 'Project 2'
          }
        ]
      }
    ]
    */
    this.tasksGroupsService.fetchRouteMap().subscribe((routeMap: RouterMap) => {
      const group: TasksGroup = TasksGroup.fromResponse(routeMap)
      this.groups = (group.tasks.length > 0) ? [group] : group.children;

    });
  }

  collapseAll() {
    // Logic to collapse all tree nodes
  }

  collapseNode(node: TreeNode) {
    node.expanded = false;
    if (node.children) {
      node.children.forEach(child => this.collapseNode(child));
    }
  }

  onSelectedTask(task: Task) {
    this.selectedTask = task;
  }

}
