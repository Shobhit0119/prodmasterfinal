import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QualityCheckDialog } from './quality-check-dialog';

describe('QualityCheckDialog', () => {
  let component: QualityCheckDialog;
  let fixture: ComponentFixture<QualityCheckDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QualityCheckDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QualityCheckDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
