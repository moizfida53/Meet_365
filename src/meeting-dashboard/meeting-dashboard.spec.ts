import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MeetingDashboard } from './meeting-dashboard';

describe('MeetingDashboard', () => {
  let component: MeetingDashboard;
  let fixture: ComponentFixture<MeetingDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MeetingDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MeetingDashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
