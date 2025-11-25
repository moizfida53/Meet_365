// ============================================
// dashboard.component.ts
// ============================================
import { Component, inject } from '@angular/core';
import { CommonModule, Time } from '@angular/common';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

interface Meeting {
  id: string;
  time: { start: string; end: string };
  title: string;
  type: 'DASHBOARD.TYPE.ONLINE' | 'DASHBOARD.TYPE.OFFLINE';
  location: string;
  link?: string;
}

interface DaySchedule {
  day: string;
  date: number;
  meetings: Meeting[];
}

interface Tab {
  label: string;
  count: number;
  active: boolean;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
  private router = inject(Router);

  currentMonth = 'DASHBOARD.OCTOBER_2025_MEETINGS';
  currentWeek = 4;
  weekRange = 'DASHBOARD.WEEK_RANGE';
  activeMeetingsCount = 5;

  tabs: Tab[] = [
    { label: 'DASHBOARD.TYPE.ALL_MEETINGS', count: 8, active: true },
    { label: 'DASHBOARD.TYPE.ONLINE', count: 5, active: false },
    { label: 'DASHBOARD.TYPE.OFFLINE', count: 3, active: false }
  ];


onTabClick(selectedTab: Tab): void {
  this.tabs.forEach(tab => tab.active = false);
  selectedTab.active = true;

  // Extract type key from selectedTab label
  const typeKey = selectedTab.label; // e.g., 'DASHBOARD.TYPE.ALL_MEETINGS'

  this.filteredWeekDays = this.weekDays.map(day => {
    let filteredMeetings = day.meetings;

    // Only filter if not 'ALL_MEETINGS'
    if (typeKey !== 'DASHBOARD.TYPE.ALL_MEETINGS') {
      filteredMeetings = filteredMeetings.filter(m => m.type === typeKey);
    }

    return { ...day, meetings: filteredMeetings };
  }).filter(day => day.meetings.length > 0);
}


weekDays: DaySchedule[] = [
  {
    day: 'DASHBOARD.DAYS.SUN',
    date: 26,
    meetings: [
      { id: '1', time: { start: '9:00', end: '11:00' }, title: 'DASHBOARD.MEETING_TITLE', type: 'DASHBOARD.TYPE.ONLINE', location: 'DASHBOARD.LOCATION.ZOOM_LINK' },
      { id: '2', time: { start: '9:00', end: '11:00' }, title: 'DASHBOARD.MEETING_TITLE', type: 'DASHBOARD.TYPE.ONLINE', location: 'DASHBOARD.LOCATION.ZOOM_LINK' },
      { id: '3', time: { start: '9:00', end: '11:00' }, title: 'DASHBOARD.MEETING_TITLE', type: 'DASHBOARD.TYPE.ONLINE', location: 'DASHBOARD.LOCATION.ZOOM_LINK' },
      { id: '4', time: { start: '9:00', end: '11:00' }, title: 'DASHBOARD.MEETING_TITLE', type: 'DASHBOARD.TYPE.ONLINE', location: 'DASHBOARD.LOCATION.ZOOM_LINK' }
    ]
  },
  {
    day: 'DASHBOARD.DAYS.MON',
    date: 27,
    meetings: [
      { id: '5', time: { start: '9:00', end: '11:00' }, title: 'DASHBOARD.MEETING_TITLE', type: 'DASHBOARD.TYPE.OFFLINE', location: 'DASHBOARD.LOCATION.ROOM_5A' },
      { id: '6', time: { start: '9:00', end: '11:00' }, title: 'DASHBOARD.MEETING_TITLE', type: 'DASHBOARD.TYPE.OFFLINE', location: 'DASHBOARD.LOCATION.ROOM_5A' },
      { id: '7', time: { start: '9:00', end: '11:00' }, title: 'DASHBOARD.MEETING_TITLE', type: 'DASHBOARD.TYPE.OFFLINE', location: 'DASHBOARD.LOCATION.ROOM_5A' }
    ]
  },
  {
    day: 'DASHBOARD.DAYS.TUE',
    date: 28,
    meetings: [
      { id: '8', time: { start: '9:00', end: '11:00' }, title: 'DASHBOARD.MEETING_TITLE', type: 'DASHBOARD.TYPE.ONLINE', location: 'DASHBOARD.LOCATION.ZOOM_LINK' },
      { id: '9', time: { start: '9:00', end: '11:00' }, title: 'DASHBOARD.MEETING_TITLE', type: 'DASHBOARD.TYPE.ONLINE', location: 'DASHBOARD.LOCATION.ZOOM_LINK' }
    ]
  },
  {
    day: 'DASHBOARD.DAYS.WED',
    date: 29,
    meetings: [
      { id: '10', time: { start: '9:00', end: '11:00' }, title: 'DASHBOARD.MEETING_TITLE', type: 'DASHBOARD.TYPE.ONLINE', location: 'DASHBOARD.LOCATION.ZOOM_LINK' },
      { id: '11', time: { start: '9:00', end: '11:00' }, title: 'DASHBOARD.MEETING_TITLE', type: 'DASHBOARD.TYPE.ONLINE', location: 'DASHBOARD.LOCATION.ZOOM_LINK' }
    ]
  },
  {
    day: 'DASHBOARD.DAYS.THU',
    date: 30,
    meetings: [
      { id: '12', time: { start: '9:00', end: '11:00' }, title: 'DASHBOARD.MEETING_TITLE', type: 'DASHBOARD.TYPE.ONLINE', location: 'DASHBOARD.LOCATION.ZOOM_LINK' },
      { id: '13', time: { start: '9:00', end: '11:00' }, title: 'DASHBOARD.MEETING_TITLE', type: 'DASHBOARD.TYPE.OFFLINE', location: 'DASHBOARD.LOCATION.ROOM_5A' },
      { id: '14', time: { start: '9:00', end: '11:00' }, title: 'DASHBOARD.MEETING_TITLE', type: 'DASHBOARD.TYPE.OFFLINE', location: 'DASHBOARD.LOCATION.ROOM_5A' }
    ]
  },
  {
    day: 'DASHBOARD.DAYS.FRI',
    date: 31,
    meetings: [
      { id: '15', time: { start: '9:00', end: '11:00' }, title: 'DASHBOARD.MEETING_TITLE', type: 'DASHBOARD.TYPE.ONLINE', location: 'DASHBOARD.LOCATION.ZOOM_LINK' },
      { id: '16', time: { start: '9:00', end: '11:00' }, title: 'DASHBOARD.MEETING_TITLE', type: 'DASHBOARD.TYPE.ONLINE', location: 'DASHBOARD.LOCATION.ZOOM_LINK' },
      { id: '17', time: { start: '9:00', end: '11:00' }, title: 'DASHBOARD.MEETING_TITLE', type: 'DASHBOARD.TYPE.ONLINE', location: 'DASHBOARD.LOCATION.ZOOM_LINK' }
    ]
  },
  {
    day: 'DASHBOARD.DAYS.SAT',
    date: 1,
    meetings: [
      { id: '18', time: { start: '9:00', end: '11:00' }, title: 'DASHBOARD.MEETING_TITLE', type: 'DASHBOARD.TYPE.ONLINE', location: 'DASHBOARD.LOCATION.ZOOM_LINK' },
      { id: '19', time: { start: '9:00', end: '11:00' }, title: 'DASHBOARD.MEETING_TITLE', type: 'DASHBOARD.TYPE.ONLINE', location: 'DASHBOARD.LOCATION.ZOOM_LINK' },
      { id: '20', time: { start: '9:00', end: '11:00' }, title: 'DASHBOARD.MEETING_TITLE', type: 'DASHBOARD.TYPE.ONLINE', location: 'DASHBOARD.LOCATION.ZOOM_LINK' }
    ]
  }
];


  filteredWeekDays: DaySchedule[] = []; // Holds filtered meetings

  constructor() {
    this.filteredWeekDays = this.weekDays; // initialize
  }

  onPreviousWeek(): void {
    this.currentWeek--;
  }

  onNextWeek(): void {
    this.currentWeek++;
  }

  openMeetingDetails(): void {
    this.router.navigate(['/added-documents']);
  }


onSearch(query: string): void {
  const lowerQuery = query.toLowerCase();

  this.filteredWeekDays = this.weekDays
    .map(day => {
      const filteredMeetings = day.meetings.filter(meeting =>
        meeting.title.toLowerCase().includes(lowerQuery) ||
        meeting.location.toLowerCase().includes(lowerQuery) ||
        meeting.type.toLowerCase().includes(lowerQuery) ||
        meeting.time.start.toLowerCase().includes(lowerQuery) ||  // check start time
        meeting.time.end.toLowerCase().includes(lowerQuery)       // check end time
      );
      return { ...day, meetings: filteredMeetings };
    })
    .filter(day => day.meetings.length > 0); // remove days with no meetings
}


}
