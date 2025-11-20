import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowLaboratories } from './show-laboratories';

describe('ShowLaboratories', () => {
  let component: ShowLaboratories;
  let fixture: ComponentFixture<ShowLaboratories>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowLaboratories]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowLaboratories);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
