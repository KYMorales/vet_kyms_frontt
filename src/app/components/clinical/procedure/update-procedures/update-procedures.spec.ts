import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateProcedures } from './update-procedures';

describe('UpdateProcedures', () => {
  let component: UpdateProcedures;
  let fixture: ComponentFixture<UpdateProcedures>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateProcedures]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateProcedures);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
