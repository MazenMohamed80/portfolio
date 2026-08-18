import { TestBed } from '@angular/core/testing';

import { EducationServices } from './education-services';

describe('EducationServices', () => {
  let service: EducationServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EducationServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
