import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateLaboratories } from './update-laboratories';

describe('UpdateLaboratories', () => {
  let component: UpdateLaboratories;
  let fixture: ComponentFixture<UpdateLaboratories>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateLaboratories]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateLaboratories);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
