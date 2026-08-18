import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminHero } from './admin-hero';

describe('AdminHero', () => {
  let component: AdminHero;
  let fixture: ComponentFixture<AdminHero>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminHero],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminHero);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
