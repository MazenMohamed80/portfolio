import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminProjectsForm } from './admin-projects-form';

describe('AdminProjectsForm', () => {
  let component: AdminProjectsForm;
  let fixture: ComponentFixture<AdminProjectsForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminProjectsForm],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminProjectsForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
