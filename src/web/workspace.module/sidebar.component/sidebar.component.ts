import { Component, ElementRef, OnInit, QueryList, ViewChildren } from '@angular/core';
import { MenuItem } from '../sidebar-menu-item.component/sidebar-menu-item.component';

@Component({
  selector: 'prx-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  menuItems: MenuItem[] = [
    {
      icon: 'pi pi-home',
      title: 'Dashboards',
      children: [
        {
          icon: 'pi pi-home',
          title: 'Project dashboard',
        },
        {
          icon: 'pi pi-users',
          title: 'Team and contributors',
        },
        {
          icon: 'pi pi-compass',
          title: 'Performance',
        }
      ]
    },
    {
      icon: 'pi pi-compass',
      title: 'Performance',
    },
    {
      icon: 'pi pi-chart-line',
      title: 'Reports',
      children: [
        {
          icon: 'pi pi-chart-bar',
          title: 'Charts',
          link: [] // Assuming no direct link
        },
        {
          icon: 'pi pi-filter-fill',
          title: 'Data Queries',
          link: [] // Assuming no direct link
        }
      ]
    },
    {
      icon: 'pi pi-sitemap',
      title: 'Groups',
      link: ['/task-manager']
    },
    {
      icon: 'pi pi-bolt',
      title: 'Workers',
      link: ['/task-manager', 'workers'] // Assuming no direct link
    },
    {
      icon: 'pi pi-calendar',
      title: 'Schedules',
      link: ['/schedules'] // Assuming no direct link
    },
    {
      icon: 'pi pi-desktop',
      title: 'Agents',
      link: ['/agents']
    },
    {
      icon: 'pi pi-folder',
      title: 'Storage',
      link: ['/agents']
    },
    {
      icon: 'pi pi-server',
      title: 'Data Sources',
      link: ['/data-sources']
    },

    {
      title: 'Settings',
      icon: 'pi pi-cog'
    },

  ];

  constructor() { }

  ngOnInit(): void {
  }
}
