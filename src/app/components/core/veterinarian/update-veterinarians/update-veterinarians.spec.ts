import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateVeterinarians } from './update-veterinarians';

describe('UpdateVeterinarians', () => {
  let component: UpdateVeterinarians;
  let fixture: ComponentFixture<UpdateVeterinarians>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateVeterinarians]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateVeterinarians);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
