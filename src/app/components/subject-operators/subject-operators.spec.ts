import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubjectOperators } from './subject-operators';

describe('SubjectOperators', () => {
  let component: SubjectOperators;
  let fixture: ComponentFixture<SubjectOperators>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubjectOperators]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubjectOperators);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
