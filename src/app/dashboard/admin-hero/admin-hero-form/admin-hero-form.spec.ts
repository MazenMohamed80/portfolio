import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminHeroForm } from './admin-hero-form';

describe('AdminHeroForm', () => {
  let component: AdminHeroForm;
  let fixture: ComponentFixture<AdminHeroForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminHeroForm],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminHeroForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
