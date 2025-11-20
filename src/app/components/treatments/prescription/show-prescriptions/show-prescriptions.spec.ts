import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowPrescriptions } from './show-prescriptions';

describe('ShowPrescriptions', () => {
  let component: ShowPrescriptions;
  let fixture: ComponentFixture<ShowPrescriptions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowPrescriptions]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowPrescriptions);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
