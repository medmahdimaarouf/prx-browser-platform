import { TestBed } from '@angular/core/testing';

import { PrxApiService } from './prx-api.service';

describe('PrxApiService', () => {
  let service: PrxApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PrxApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
