import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateVaccineApplications } from './create-vaccine-applications';

describe('CreateVaccineApplications', () => {
  let component: CreateVaccineApplications;
  let fixture: ComponentFixture<CreateVaccineApplications>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateVaccineApplications]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateVaccineApplications);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
