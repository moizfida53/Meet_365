import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllMeetings } from './all-meetings';

describe('AllMeetings', () => {
  let component: AllMeetings;
  let fixture: ComponentFixture<AllMeetings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllMeetings]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllMeetings);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
