import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminSkillsCard } from './admin-skills-card';

describe('AdminSkillsCard', () => {
  let component: AdminSkillsCard;
  let fixture: ComponentFixture<AdminSkillsCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminSkillsCard],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminSkillsCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
