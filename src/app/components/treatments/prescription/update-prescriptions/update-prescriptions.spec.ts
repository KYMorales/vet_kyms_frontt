import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdatePrescriptions } from './update-prescriptions';

describe('UpdatePrescriptions', () => {
  let component: UpdatePrescriptions;
  let fixture: ComponentFixture<UpdatePrescriptions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdatePrescriptions]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdatePrescriptions);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
