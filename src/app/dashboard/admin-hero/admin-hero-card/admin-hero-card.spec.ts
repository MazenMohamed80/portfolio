import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminHeroCard } from './admin-hero-card';

describe('AdminHeroCard', () => {
  let component: AdminHeroCard;
  let fixture: ComponentFixture<AdminHeroCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminHeroCard],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminHeroCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
