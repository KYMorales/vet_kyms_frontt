import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateProcedures } from './create-procedures';

describe('CreateProcedures', () => {
  let component: CreateProcedures;
  let fixture: ComponentFixture<CreateProcedures>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateProcedures]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateProcedures);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
