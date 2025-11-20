import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateVaccineApplications } from './update-vaccine-applications';

describe('UpdateVaccineApplications', () => {
  let component: UpdateVaccineApplications;
  let fixture: ComponentFixture<UpdateVaccineApplications>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateVaccineApplications]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateVaccineApplications);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
