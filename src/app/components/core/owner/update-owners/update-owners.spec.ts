import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateOwners } from './update-owners';

describe('UpdateOwners', () => {
  let component: UpdateOwners;
  let fixture: ComponentFixture<UpdateOwners>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateOwners]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateOwners);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
