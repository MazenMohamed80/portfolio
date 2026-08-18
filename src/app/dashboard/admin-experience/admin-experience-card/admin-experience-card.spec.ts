import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminExperienceCard } from './admin-experience-card';

describe('AdminExperienceCard', () => {
  let component: AdminExperienceCard;
  let fixture: ComponentFixture<AdminExperienceCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminExperienceCard],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminExperienceCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
