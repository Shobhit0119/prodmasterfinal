import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QualityCheckList } from './quality-check-list';

describe('QualityCheckList', () => {
  let component: QualityCheckList;
  let fixture: ComponentFixture<QualityCheckList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QualityCheckList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QualityCheckList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
