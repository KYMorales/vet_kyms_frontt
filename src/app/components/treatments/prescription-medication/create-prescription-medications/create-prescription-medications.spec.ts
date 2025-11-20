import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatePrescriptionMedications } from './create-prescription-medications';

describe('CreatePrescriptionMedications', () => {
  let component: CreatePrescriptionMedications;
  let fixture: ComponentFixture<CreatePrescriptionMedications>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreatePrescriptionMedications]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreatePrescriptionMedications);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
