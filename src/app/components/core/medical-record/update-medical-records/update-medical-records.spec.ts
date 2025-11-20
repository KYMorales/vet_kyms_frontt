import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateMedicalRecords } from './update-medical-records';

describe('UpdateMedicalRecords', () => {
  let component: UpdateMedicalRecords;
  let fixture: ComponentFixture<UpdateMedicalRecords>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateMedicalRecords]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateMedicalRecords);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
