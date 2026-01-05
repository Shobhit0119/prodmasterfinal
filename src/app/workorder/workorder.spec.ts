import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Workorder } from './workorder';

describe('Workorder', () => {
  let component: Workorder;
  let fixture: ComponentFixture<Workorder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Workorder]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Workorder);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
