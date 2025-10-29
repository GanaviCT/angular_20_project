import { TestBed } from '@angular/core/testing';

import { BehaviourSubject } from './behaviour-subject';

describe('BehaviourSubject', () => {
  let service: BehaviourSubject;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BehaviourSubject);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
