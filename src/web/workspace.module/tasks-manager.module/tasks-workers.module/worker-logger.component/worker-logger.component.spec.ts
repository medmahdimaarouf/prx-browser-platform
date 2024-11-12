import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorkerLoggerComponent } from './worker-logger.component';

describe('WorkerLoggerComponent', () => {
  let component: WorkerLoggerComponent;
  let fixture: ComponentFixture<WorkerLoggerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WorkerLoggerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WorkerLoggerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
