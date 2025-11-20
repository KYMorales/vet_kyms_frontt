import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatePets } from './create-pets';

describe('CreatePets', () => {
  let component: CreatePets;
  let fixture: ComponentFixture<CreatePets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreatePets]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreatePets);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
