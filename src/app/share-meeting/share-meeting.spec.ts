import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShareMeeting } from './share-meeting';

describe('ShareMeeting', () => {
  let component: ShareMeeting;
  let fixture: ComponentFixture<ShareMeeting>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShareMeeting]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShareMeeting);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
