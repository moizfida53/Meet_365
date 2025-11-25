import { Component, inject } from '@angular/core';
import {  NavigationEnd, Router, RouterOutlet } from "@angular/router";
import { MeetingDetailsComponent } from "./meeting-details/meeting-details";
import { filter } from 'rxjs/operators';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-new-meeting',
  imports: [RouterOutlet, MeetingDetailsComponent,CommonModule,TranslateModule],
  templateUrl: './new-meeting.html',
  styleUrl: './new-meeting.scss',
})
export class NewMeeting {

  router = inject(Router);
  private translate = inject(TranslateService);

isArabic(): boolean {
  return this.translate.currentLang === 'ar';
}
  
steps = [
  { label: 'MEETING_FORM.STEPS.MEETING_DETAILS', completed: false, active: false },
  { label: 'MEETING_FORM.STEPS.AGENDA_ITEMS', completed: false, active: false },
  { label: 'MEETING_FORM.STEPS.INVITATION_MESSAGE', completed: false, active: false }
];


  constructor() {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.updateStepsBasedOnRoute();
      });
  }

progressFill = '0%';

updateStepsBasedOnRoute() {
  const url = this.router.url;

  // Reset
  this.steps.forEach(s => {
    s.active = false;
    s.completed = false;
  });

  if (url === '/new-meeting/meeting-details') {
    this.steps[0].active = true;
    this.progressFill = '0%';
  }

  if (url === '/new-meeting/agenda-items') {
    this.steps[0].completed = true;
    this.steps[1].active = true;
    this.progressFill = '50%';
  }

  if (url === '/new-meeting/invitation-Message') {
    this.steps[0].completed = true;
    this.steps[1].completed = true;
    this.steps[2].active = true;
    this.progressFill = '100%';
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });

}

}
