import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QualityCheck } from './quality-check';

describe('QualityCheck', () => {
  let component: QualityCheck;
  let fixture: ComponentFixture<QualityCheck>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QualityCheck]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QualityCheck);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
