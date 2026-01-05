import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QualityCheckDetails } from './quality-check-details';

describe('QualityCheckDetails', () => {
  let component: QualityCheckDetails;
  let fixture: ComponentFixture<QualityCheckDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QualityCheckDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QualityCheckDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
