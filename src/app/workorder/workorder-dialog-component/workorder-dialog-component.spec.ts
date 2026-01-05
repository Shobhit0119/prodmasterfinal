import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorkorderDialogComponent } from './workorder-dialog-component';

describe('WorkorderDialogComponent', () => {
  let component: WorkorderDialogComponent;
  let fixture: ComponentFixture<WorkorderDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkorderDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WorkorderDialogComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
