import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RunTaskComponent } from './run-task.component';

describe('RunTaskComponent', () => {
  let component: RunTaskComponent;
  let fixture: ComponentFixture<RunTaskComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RunTaskComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RunTaskComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
