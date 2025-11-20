import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowVaccines } from './show-vaccines';

describe('ShowVaccines', () => {
  let component: ShowVaccines;
  let fixture: ComponentFixture<ShowVaccines>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowVaccines]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowVaccines);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
