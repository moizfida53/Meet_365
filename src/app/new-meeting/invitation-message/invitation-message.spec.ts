import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvitationMessageComponent } from './invitation-message';

describe('InvitationMessage', () => {
  let component: InvitationMessageComponent;
  let fixture: ComponentFixture<InvitationMessageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvitationMessageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InvitationMessageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
