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
      icon: 'pi pi-check-square',
      title: 'Tasks',
      children: [
        {
          icon: 'pi pi-sitemap',
          title: 'Groups',
          link: ['/task-manager']
        },
        {
          icon: 'pi pi-bolt',
          title: 'Processing',
          link: ['task-manager','workers'] // Assuming no direct link
        },
        {
          icon: 'pi pi-hourglass',
          title: 'In Queue',
          link: [] // Assuming no direct link
        },
        {
          icon: 'pi pi-calendar',
          title: 'Scheduled',
          link: [] // Assuming no direct link
        }
      ]
    },
    /*{
      icon: 'pi pi-bolt',
      title: 'Workers',
      children: [
        {
          icon: 'pi pi-bolt',
          title: 'Processing',
          link: [] // Assuming no direct link
        },
        {
          icon: 'pi pi-hourglass',
          title: 'In Queue',
          link: [] // Assuming no direct link
        },
        {
          icon: 'pi pi-calendar',
          title: 'Scheduled',
          link: [] // Assuming no direct link
        }
      ]
    },*/

    {
      icon: 'pi pi-desktop',
      title: 'Agents',
      children: [
        {
          icon: 'pi pi-wrench',
          title: 'Manage',
          link:['/agents']
        },
        {
          icon: 'pi pi-shopping-bag',
          title: 'Agents Store',
        },
      ]
    },
    {
      icon: 'pi pi-folder',
      title: 'Storage',
      children: [
        {
          icon: 'pi pi-prime',
          title: 'PrimeIcons',
          link: ['/utilities/icons']
        },
        {
          icon: 'pi pi-palette',
          title: 'Colors',
          link: ['/utilities/colors']
        },
        {
          icon: 'pi pi-desktop',
          title: 'PrimeFlex',
          link: ['https://www.primefaces.org/primeflex/']
        },
        {
          icon: 'pi pi-pencil',
          title: 'Figma',
          link: ['https://www.figma.com/file/lKooXEoqqWz7PBYwJ7B8QS/Preview-%7C-Diamond-2022?node-id=271%3A12531']
        }
      ]
    },
    {
      icon: 'pi pi-server',
      title: 'Data Sources',
      children: [
        {
          icon: 'pi pi-globe',
          title: 'Landing',
          link: ['/landing']
        },
        {
          icon: 'pi pi-user',
          title: 'Auth',
          children: [
            {
              icon: 'pi pi-sign-in',
              title: 'Login',
              link: ['/auth/login']
            },
            // ... other auth items
          ]
        },
        // ... other data source items
      ]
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
