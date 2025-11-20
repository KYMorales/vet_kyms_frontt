import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowPets } from './show-pets';

describe('ShowPets', () => {
  let component: ShowPets;
  let fixture: ComponentFixture<ShowPets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowPets]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowPets);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
