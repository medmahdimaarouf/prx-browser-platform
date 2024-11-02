import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WorkspaceLayoutComponent } from './workspace-layout.component/workspace-layout.component';
import { WorkspaceRoutingModule } from './workspace-routing.module';
import { BreadcrumbComponent } from './breadcrumb.component/breadcrumb.component';
import { TopBarComponent } from './top-bar.component/top-bar.component';
import { SidebarComponent } from './sidebar.component/sidebar.component';
import { SidebarMenuItemComponent } from './sidebar-menu-item.component/sidebar-menu-item.component';


@NgModule({
  declarations: [
    WorkspaceLayoutComponent,
    TopBarComponent,
    BreadcrumbComponent,
    SidebarComponent,
    SidebarMenuItemComponent
  ],
  imports: [
    CommonModule,
    WorkspaceRoutingModule
  ]
})
export class WorkspaceModule { }
