import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowMedicalRecords } from './show-medical-records';

describe('ShowMedicalRecords', () => {
  let component: ShowMedicalRecords;
  let fixture: ComponentFixture<ShowMedicalRecords>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowMedicalRecords]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowMedicalRecords);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
