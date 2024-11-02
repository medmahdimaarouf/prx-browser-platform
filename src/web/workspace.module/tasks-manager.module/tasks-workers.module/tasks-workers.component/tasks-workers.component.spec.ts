import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TasksWorkersComponent } from './tasks-workers.component';

describe('TasksWorkersComponent', () => {
  let component: TasksWorkersComponent;
  let fixture: ComponentFixture<TasksWorkersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TasksWorkersComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TasksWorkersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
