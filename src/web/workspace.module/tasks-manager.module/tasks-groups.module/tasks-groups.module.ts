import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TasksGroupsLayoutComponent } from './tasks-groups-layout.component/tasks-groups-layout.component';
import { TasksGroupsRoutingModule } from './tasks-groups-routing.module';
import { SharedModule } from 'src/web/shared.module/shared.module';
import { SplitterModule } from 'primeng/splitter';
import { TreeModule } from 'primeng/tree';
import { CardModule } from 'primeng/card';
import { PanelModule } from 'primeng/panel';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { BrowserModule } from '@angular/platform-browser';
import { ButtonModule } from "primeng/button";
import { InputTextModule } from 'primeng/inputtext';
import { TabViewModule } from 'primeng/tabview';
import { TagModule } from 'primeng/tag';
import { SplitButtonModule } from 'primeng/splitbutton';
import { TasksGroupComponent } from './tasks-group.component/tasks-group.component';


@NgModule({
  declarations: [
    TasksGroupsLayoutComponent,
    TasksGroupComponent
  ],
  imports: [
    CommonModule,
    TreeModule,
    SharedModule,
    SplitterModule,
    CardModule,
    PanelModule,
    ButtonModule,
    InputTextModule,
    TabViewModule,
    TagModule,
    SplitButtonModule,
    TasksGroupsRoutingModule
  ]
})
export class TasksGroupsModule { }
