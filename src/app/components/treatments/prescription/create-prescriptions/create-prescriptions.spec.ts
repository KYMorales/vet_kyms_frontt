import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatePrescriptions } from './create-prescriptions';

describe('CreatePrescriptions', () => {
  let component: CreatePrescriptions;
  let fixture: ComponentFixture<CreatePrescriptions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreatePrescriptions]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreatePrescriptions);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
