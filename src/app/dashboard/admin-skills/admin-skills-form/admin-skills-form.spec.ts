import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminSkillsForm } from './admin-skills-form';

describe('AdminSkillsForm', () => {
  let component: AdminSkillsForm;
  let fixture: ComponentFixture<AdminSkillsForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminSkillsForm],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminSkillsForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
