import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { MeetingService } from '../../services/Meeting.service';

interface Meeting {
  topic: string;
  status: 'pending' | 'completed' | 'planned' | 'canceled';
  type: string;
  organizer: string;
  date: string;
  code: string;
}

interface Tab {
  id: string;
  label: string;
  count: number;
  bgClass?: string;
}

interface StatusStyle {
  bg: string;
  text: string;
}

@Component({
  selector: 'app-all-meetings',
  standalone: true,
  imports: [CommonModule,TranslateModule],
  templateUrl: './all-meetings.html',
  styleUrls: ['./all-meetings.scss'],
})
export class AllMeetingsComponent {
  private router = inject(Router);

  meetingsAPi: any[] = [];

  constructor(private meetingService: MeetingService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.meetingService.getAll()
      .subscribe(res => {
        this.meetingsAPi = res;
      });
  }
  activeTab = 'all';

  svgPaths = {
    addCircle:
      'M10.5 1.5C14.6421 1.5 18 4.85786 18 9C18 13.1421 14.6421 16.5 10.5 16.5C6.35786 16.5 3 13.1421 3 9C3 4.85786 6.35786 1.5 10.5 1.5Z M10.5 6V12M13.5 9H7.5',
  };

  tabs: Tab[] = [
    { id: 'all', label: 'ALL_MEETINGS_TAB', count: 8, bgClass: 'bg-dark' },
    { id: 'planned', label: 'PLANNED', count: 5, bgClass: 'bg-secondary' },
    { id: 'completed', label: 'COMPLETED', count: 3, bgClass: 'bg-secondary' },
    { id: 'canceled', label: 'CANCELED', count: 1, bgClass: 'bg-danger' },
  ];

  meetings: Meeting[] = [
    {
      topic: 'Internal Delegations Discussion With CEO',
      status: 'pending',
      type: 'Online',
      organizer: 'Omar Ashraf',
      date: '21/08/2025 | 9:13',
      code: 'MM-991',
    },
    {
      topic: 'Project Proposal Presentation',
      status: 'completed',
      type: 'Online',
      organizer: 'Omar Ashraf',
      date: '21/08/2025 | 9:13',
      code: 'MM-154',
    },
    {
      topic: 'New Project Kickoff',
      status: 'completed',
      type: 'Face to Face - Room 1A',
      organizer: 'Mohammed Amir',
      date: '21/08/2025 | 9:13',
      code: 'MM-981',
    },
    {
      topic: 'Weekly Stand-up Meeting',
      status: 'planned',
      type: 'Face to Face - Room 5A',
      organizer: 'Hany Abdellrahman',
      date: '21/08/2025 | 9:13',
      code: 'MM-645',
    },
    {
      topic: 'New Project Action Plan Discussion',
      status: 'canceled',
      type: 'Online',
      organizer: 'Omar Ashraf',
      date: '21/08/2025 | 9:13',
      code: 'MM-991',
    },
    {
      topic: 'Project Follow-up Meeting',
      status: 'planned',
      type: 'Face to Face - Room 3A',
      organizer: 'Hany Abdellrahman',
      date: '21/08/2025 | 9:13',
      code: 'MM-784',
    },
    {
      topic: 'Monthly Meeting',
      status: 'planned',
      type: 'Face to Face - Room 5A',
      organizer: 'Hany Abdellrahman',
      date: '21/08/2025 | 9:13',
      code: 'MM-236',
    },
    {
      topic: 'Dev Interview',
      status: 'planned',
      type: 'Online',
      organizer: 'Mohammed Amir',
      date: '21/08/2025 | 9:13',
      code: 'MM-444',
    },
  ];

  statusStyles: Record<string, StatusStyle> = {
    pending: { bg: 'status-pending', text: 'Pending' },
    completed: { bg: 'status-completed', text: 'Completed' },
    planned: { bg: 'status-planned', text: 'Planned' },
    canceled: { bg: 'status-canceled', text: 'Canceled' },
  };

  setActiveTab(tabId: string): void {
    this.activeTab = tabId;
  }

  getStatusClass(status: string): string {
    return this.statusStyles[status]?.bg;
  }

  getStatusText(status: string): string {
    return this.statusStyles[status]?.text || 'Unknown';
  }

  getTabBadgeClass(tab: Tab): string {
    if (this.activeTab === tab.id) {
      return 'badge-active';
    }
    return tab.id === 'canceled' ? 'badge-canceled' : 'badge-inactive';
  }

navigateToDetails(code: string): void {
  const meeting = this.filteredMeetings.find(m => m.code === code);

  if (!meeting) return; // safety check

  if (meeting.status === 'planned') {
    this.router.navigate(['/meeting-planned']); // ✅ navigate to planned
  } else {
    this.router.navigate(['/added-documents']); // ✅ navigate to added documents
  }
}

  createNewMeeting(): void {
    console.log('Create new meeting');
    this.router.navigate(['/new-meeting/meeting-details']); // ✅ navigate to route
  }

  get filteredMeetings(): Meeting[] {
    if (this.activeTab === 'all') {
      return this.meetings;
    }
    return this.meetings.filter((meeting) => meeting.status === this.activeTab);
  }
}
