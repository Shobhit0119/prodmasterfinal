import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Workorderschedule } from './workorderschedule';

describe('Workorderschedule', () => {
  let component: Workorderschedule;
  let fixture: ComponentFixture<Workorderschedule>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Workorderschedule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Workorderschedule);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
