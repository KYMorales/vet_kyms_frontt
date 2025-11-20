import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateMedicalRecords } from './create-medical-records';

describe('CreateMedicalRecords', () => {
  let component: CreateMedicalRecords;
  let fixture: ComponentFixture<CreateMedicalRecords>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateMedicalRecords]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateMedicalRecords);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
