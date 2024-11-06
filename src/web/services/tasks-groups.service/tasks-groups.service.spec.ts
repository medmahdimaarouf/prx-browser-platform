import { TestBed } from '@angular/core/testing';

import { TasksGroupsService } from './tasks-groups.service';

describe('TasksGroupsService', () => {
  let service: TasksGroupsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TasksGroupsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
