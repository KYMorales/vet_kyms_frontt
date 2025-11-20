import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateVaccines } from './update-vaccines';

describe('UpdateVaccines', () => {
  let component: UpdateVaccines;
  let fixture: ComponentFixture<UpdateVaccines>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateVaccines]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateVaccines);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
