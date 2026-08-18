import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminMessagesMeForm } from './admin-messages-me-form';

describe('AdminMessagesMeForm', () => {
  let component: AdminMessagesMeForm;
  let fixture: ComponentFixture<AdminMessagesMeForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminMessagesMeForm],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminMessagesMeForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
