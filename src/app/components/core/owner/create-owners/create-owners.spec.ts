import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateOwners } from './create-owners';

describe('CreateOwners', () => {
  let component: CreateOwners;
  let fixture: ComponentFixture<CreateOwners>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateOwners]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateOwners);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
