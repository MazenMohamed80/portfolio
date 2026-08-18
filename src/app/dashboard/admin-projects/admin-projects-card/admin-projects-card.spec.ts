import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminProjectsCard } from './admin-projects-card';

describe('AdminProjectsCard', () => {
  let component: AdminProjectsCard;
  let fixture: ComponentFixture<AdminProjectsCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminProjectsCard],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminProjectsCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
