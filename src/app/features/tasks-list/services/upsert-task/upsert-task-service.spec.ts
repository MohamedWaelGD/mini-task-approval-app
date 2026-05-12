import { TestBed } from '@angular/core/testing';

import { UpsertTaskService } from './upsert-task-service';

describe('UpsertTaskService', () => {
  let service: UpsertTaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UpsertTaskService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
