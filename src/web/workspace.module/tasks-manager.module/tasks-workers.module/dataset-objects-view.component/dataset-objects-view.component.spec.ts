import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DatasetObjectsViewComponent } from './dataset-objects-view.component';

describe('DatasetObjectsViewComponent', () => {
  let component: DatasetObjectsViewComponent;
  let fixture: ComponentFixture<DatasetObjectsViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DatasetObjectsViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DatasetObjectsViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
