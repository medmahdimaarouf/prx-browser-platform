import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskWorkerDatasetComponent } from './task-worker-dataset.component';

describe('TaskWorkerDatasetComponent', () => {
  let component: TaskWorkerDatasetComponent;
  let fixture: ComponentFixture<TaskWorkerDatasetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TaskWorkerDatasetComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaskWorkerDatasetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
