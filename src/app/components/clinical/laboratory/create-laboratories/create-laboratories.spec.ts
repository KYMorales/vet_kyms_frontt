import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateLaboratories } from './create-laboratories';

describe('CreateLaboratories', () => {
  let component: CreateLaboratories;
  let fixture: ComponentFixture<CreateLaboratories>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateLaboratories]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateLaboratories);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
