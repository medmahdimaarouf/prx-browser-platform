import { Component, OnInit } from '@angular/core';
import { TreeNode } from 'primeng/api';

@Component({
  selector: 'prx-tasks-groups-layout',
  templateUrl: './tasks-groups-layout.component.html',
  styleUrls: ['./tasks-groups-layout.component.scss']
})
export class TasksGroupsLayoutComponent implements OnInit {
  taskRunMenu =
    [
      {
        label: 'Run now',
      },
      { separator: true },
      {
        label: 'Schedule',
      },
    ];
  tasks: TreeNode[] = [
    {

      label: "Documents",
      data: "Documents Folder",
      expandedIcon: "pi pi-folder-open",
      collapsedIcon: "pi pi-folder",
      expanded: true, // This expands the node by default
      children: [
        {
          label: "Work",
          data: "Work Folder",
          expandedIcon: "pi pi-folder-open",
          collapsedIcon: "pi pi-folder",
          expanded: true, // Expand this child node by default
          children: [
            {
              label: "Report.docx",
              icon: "pi pi-file",
              data: "Report Document",
              selectable: true
            },
            {
              label: "Presentation.pptx",
              icon: "pi pi-file",
              data: "Presentation File",
              selectable: true
            }
          ]
        },
        {
          label: "Personal",
          data: "Personal Folder",
          expandedIcon: "pi pi-folder-open",
          collapsedIcon: "pi pi-folder",
          expanded: true, // Expand this child node by default
          children: [
            {
              label: "Resume.docx",
              icon: "pi pi-file",
              data: "Resume Document"
            }
          ]
        }
      ]
    },
    {
      label: "Pictures",
      data: "Pictures Folder",
      expandedIcon: "pi pi-folder-open",
      collapsedIcon: "pi pi-folder",
      expanded: true,
      children: [
        {
          label: "Vacation",
          data: "Vacation Pictures",
          expandedIcon: "pi pi-folder-open",
          collapsedIcon: "pi pi-folder",
          expanded: true,
          children: [
            {
              label: "Beach.png",
              icon: "pi pi-image",
              data: "Beach Photo"
            },
            {
              label: "Mountain.png",
              icon: "pi pi-image",
              data: "Mountain Photo"
            }
          ]
        }
      ]
    }
  ];

  constructor() { }

  ngOnInit(): void { }

  collapseAll() {
    // Logic to collapse all tree nodes
    this.tasks.forEach(node => this.collapseNode(node));
  }

  collapseNode(node: TreeNode) {
    node.expanded = false;
    if (node.children) {
      node.children.forEach(child => this.collapseNode(child));
    }
  }

}
