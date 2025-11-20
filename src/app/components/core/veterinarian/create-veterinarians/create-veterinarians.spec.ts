import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateVeterinarians } from './create-veterinarians';

describe('CreateVeterinarians', () => {
  let component: CreateVeterinarians;
  let fixture: ComponentFixture<CreateVeterinarians>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateVeterinarians]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateVeterinarians);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
