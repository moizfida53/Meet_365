import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MeetingPlannedComponent } from './meeting-planned';

describe('MeetingPlanned', () => {
  let component: MeetingPlannedComponent;
  let fixture: ComponentFixture<MeetingPlannedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MeetingPlannedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MeetingPlannedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
