import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QualityCheckEdit } from './quality-check-edit';

describe('QualityCheckEdit', () => {
  let component: QualityCheckEdit;
  let fixture: ComponentFixture<QualityCheckEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QualityCheckEdit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QualityCheckEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
