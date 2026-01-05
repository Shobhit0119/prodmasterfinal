import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BomDetailsComponent } from './bom-details-component';

describe('BomDetailsComponent', () => {
  let component: BomDetailsComponent;
  let fixture: ComponentFixture<BomDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BomDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BomDetailsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
