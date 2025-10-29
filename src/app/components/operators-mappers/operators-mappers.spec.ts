import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OperatorsMappers } from './operators-mappers';

describe('OperatorsMappers', () => {
  let component: OperatorsMappers;
  let fixture: ComponentFixture<OperatorsMappers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OperatorsMappers]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OperatorsMappers);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
