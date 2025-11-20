import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateVaccines } from './create-vaccines';

describe('CreateVaccines', () => {
  let component: CreateVaccines;
  let fixture: ComponentFixture<CreateVaccines>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateVaccines]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateVaccines);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
