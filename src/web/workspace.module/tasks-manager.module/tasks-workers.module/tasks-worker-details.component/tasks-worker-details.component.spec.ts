import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TasksWorkerDetailsComponent } from './tasks-worker-details.component';

describe('TasksWorkerDetailsComponent', () => {
  let component: TasksWorkerDetailsComponent;
  let fixture: ComponentFixture<TasksWorkerDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TasksWorkerDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TasksWorkerDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
