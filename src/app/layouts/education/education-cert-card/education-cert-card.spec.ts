import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EducationCertCard } from './education-cert-card';

describe('EducationCertCard', () => {
  let component: EducationCertCard;
  let fixture: ComponentFixture<EducationCertCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EducationCertCard],
    }).compileComponents();

    fixture = TestBed.createComponent(EducationCertCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
