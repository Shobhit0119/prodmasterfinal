import { TestBed } from '@angular/core/testing';

import { QualityCheckStoreService } from './quality-check-store.service';

describe('QualityCheckStoreService', () => {
  let service: QualityCheckStoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(QualityCheckStoreService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
