import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowVeterinarians } from './show-veterinarians';

describe('ShowVeterinarians', () => {
  let component: ShowVeterinarians;
  let fixture: ComponentFixture<ShowVeterinarians>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowVeterinarians]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowVeterinarians);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
