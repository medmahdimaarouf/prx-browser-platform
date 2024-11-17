import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DatasetDatatableViewComponent } from './dataset-datatable-view.component';

describe('DatasetDatatableViewComponent', () => {
  let component: DatasetDatatableViewComponent;
  let fixture: ComponentFixture<DatasetDatatableViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DatasetDatatableViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DatasetDatatableViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
