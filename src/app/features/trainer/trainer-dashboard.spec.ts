import { TestBed } from '@angular/core/testing';

import { TrainerDashboard } from './trainer-dashboard';

describe('TrainerDashboard', () => {
  let service: TrainerDashboard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TrainerDashboard);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
