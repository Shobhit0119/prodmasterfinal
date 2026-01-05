import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditBomDialogComponent } from './edit-bom-dialog-component';

describe('EditBomDialogComponent', () => {
  let component: EditBomDialogComponent;
  let fixture: ComponentFixture<EditBomDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditBomDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditBomDialogComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
