import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowOwners } from './show-owners';

describe('ShowOwners', () => {
  let component: ShowOwners;
  let fixture: ComponentFixture<ShowOwners>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowOwners]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowOwners);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
