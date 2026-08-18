import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminMessagesCard } from './admin-messages-card';

describe('AdminMessagesCard', () => {
  let component: AdminMessagesCard;
  let fixture: ComponentFixture<AdminMessagesCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminMessagesCard],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminMessagesCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
