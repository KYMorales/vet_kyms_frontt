import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowVaccineApplications } from './show-vaccine-applications';

describe('ShowVaccineApplications', () => {
  let component: ShowVaccineApplications;
  let fixture: ComponentFixture<ShowVaccineApplications>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowVaccineApplications]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowVaccineApplications);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
