import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowProcedures } from './show-procedures';

describe('ShowProcedures', () => {
  let component: ShowProcedures;
  let fixture: ComponentFixture<ShowProcedures>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowProcedures]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowProcedures);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
