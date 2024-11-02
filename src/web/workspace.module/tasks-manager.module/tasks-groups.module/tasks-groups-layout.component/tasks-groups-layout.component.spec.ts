import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TasksGroupsLayoutComponent } from './tasks-groups-layout.component';

describe('TasksGroupsLayoutComponent', () => {
  let component: TasksGroupsLayoutComponent;
  let fixture: ComponentFixture<TasksGroupsLayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TasksGroupsLayoutComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TasksGroupsLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
