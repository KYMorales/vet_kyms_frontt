import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdatePets } from './update-pets';

describe('UpdatePets', () => {
  let component: UpdatePets;
  let fixture: ComponentFixture<UpdatePets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdatePets]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdatePets);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
