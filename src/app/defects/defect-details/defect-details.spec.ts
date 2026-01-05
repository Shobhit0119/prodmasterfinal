import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DefectDetails } from './defect-details';

describe('DefectDetails', () => {
  let component: DefectDetails;
  let fixture: ComponentFixture<DefectDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DefectDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DefectDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
