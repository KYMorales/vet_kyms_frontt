import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowPrescriptionMedications } from './show-prescription-medications';

describe('ShowPrescriptionMedications', () => {
  let component: ShowPrescriptionMedications;
  let fixture: ComponentFixture<ShowPrescriptionMedications>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowPrescriptionMedications]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowPrescriptionMedications);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
