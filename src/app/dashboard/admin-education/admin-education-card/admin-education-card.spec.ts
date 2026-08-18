import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminEducationCard } from './admin-education-card';

describe('AdminEducationCard', () => {
  let component: AdminEducationCard;
  let fixture: ComponentFixture<AdminEducationCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminEducationCard],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminEducationCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
