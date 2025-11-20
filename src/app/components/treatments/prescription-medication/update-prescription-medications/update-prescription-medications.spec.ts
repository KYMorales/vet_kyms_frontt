import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdatePrescriptionMedications } from './update-prescription-medications';

describe('UpdatePrescriptionMedications', () => {
  let component: UpdatePrescriptionMedications;
  let fixture: ComponentFixture<UpdatePrescriptionMedications>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdatePrescriptionMedications]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdatePrescriptionMedications);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
