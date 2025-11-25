import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

type ParticipantStatus = 'RSVPed' | 'Pending' | 'Declined';

interface Participant {
  id: string;
  name: string;
  status: ParticipantStatus;
  contact: string;
  rsvpDate?: string;
}

interface MeetingDetail {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  room: string;
  code: string;
  status: 'Planned' | 'Ongoing' | 'Completed' | 'Cancelled';
}

@Component({
  selector: 'app-meeting-detail',
  standalone: true,
  imports: [CommonModule,TranslateModule],
  templateUrl: './meeting-planned.html',
  styleUrl: './meeting-planned.scss'
})
export class MeetingPlannedComponent implements OnInit {
  // Meeting data
  private translate = inject(TranslateService)
  meeting: MeetingDetail = {
    id: 'MM-0123',
    title: this.translate.instant("MEETING_PLANNED.MEETING_TITLE"),
    date: '28/10/2025',
    time: '9:00 - 11:00',
    location: this.translate.instant("MEETING_PLANNED.MEETING_TYPE_FACE_TO_FACE") ,
    room: "Room 5A",
    code: 'MM-0123',
    status: this.translate.instant("MEETING_PLANNED.PLANNED")
  };

  // Participants data
  participants: Participant[] = [
    {
      id: '1',
      name: 'Mahmoud Sameer Belal',
      status: 'RSVPed',
      contact: '+201180707100',
      rsvpDate: '21/08/2025 | 9:13'
    },
    {
      id: '2',
      name: 'Sara Fathy Isaac',
      status: 'Pending',
      contact: 'saraisaac90@gmail.com'
    },
    {
      id: '3',
      name: 'Ayman Soliman',
      status: 'Pending',
      contact: 'aymansolimandev@gmail.com'
    },
    {
      id: '4',
      name: 'Khaled Fawzy',
      status: 'Pending',
      contact: '+201198475300'
    },
    {
      id: '5',
      name: 'Marwan Ghonem',
      status: 'Pending',
      contact: '+201048555741'
    },
    {
      id: '6',
      name: 'Abdullah Hussien',
      status: 'Declined',
      contact: 'abdullahh153@gmail.com'
    }
  ];

  // Statistics
  get totalParticipants(): number {
    return this.participants.length;
  }

  get rsvpedCount(): number {
    return this.participants.filter(p => p.status === 'RSVPed').length;
  }

  get pendingCount(): number {
    return this.participants.filter(p => p.status === 'Pending').length;
  }

  get declinedCount(): number {
    return this.participants.filter(p => p.status === 'Declined').length;
  }

  get rsvpRate(): number {
    return Math.round((this.rsvpedCount / this.totalParticipants) * 100);
  }

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Load meeting data from route params if available
    const meetingId = this.route.snapshot.paramMap.get('id');
    if (meetingId) {
      this.loadMeetingDetails(meetingId);
    }
  }

  private loadMeetingDetails(id: string): void {
    // Simulate API call - replace with actual service
    console.log('Loading meeting details for:', id);
  }

  // Navigation
  goToAllMeetings(): void {
    this.router.navigate(['/meetings']);
  }

  goToDashboard(): void {
    this.router.navigate(['/meeting-dashboard']);
  }

  // Participant actions
  sendReminder(participant: Participant): void {
    console.log('Sending reminder to:', participant.name);
    // Implement reminder logic
  }

  inviteAgain(participant: Participant): void {
    console.log('Sending new invitation to:', participant.name);
    // Implement re-invitation logic
  }

  // Meeting actions
  cancelMeeting(): void {
    if (confirm('Are you sure you want to cancel this meeting?')) {
      console.log('Cancelling meeting:', this.meeting.id);
      // Implement cancellation logic
    }
  }

  postponeMeeting(): void {
    console.log('Opening postpone dialog for:', this.meeting.id);
    // Implement postpone dialog/modal
  }

  // Status badge styling
  getStatusClass(status: ParticipantStatus): string {
    const statusClasses = {
      'RSVPed': 'status-rsvped',
      'Pending': 'status-pending',
      'Declined': 'status-declined'
    };
    return statusClasses[status] || '';
  }

  // Contact type detection
  isEmail(contact: string): boolean {
    return contact.includes('@');
  }

  isPhone(contact: string): boolean {
    return contact.startsWith('+') || /^\d+$/.test(contact);
  }

  // TrackBy function for performance
  trackByParticipantId(index: number, participant: Participant): string {
    return participant.id;
  }

  // Export functionality
  exportParticipants(): void {
    const csv = this.generateCSV();
    this.downloadCSV(csv, `meeting-${this.meeting.code}-participants.csv`);
  }

  private generateCSV(): string {
    const headers = ['Name', 'Status', 'Contact', 'RSVP Date'];
    const rows = this.participants.map(p => [
      p.name,
      p.status,
      p.contact,
      p.rsvpDate || 'N/A'
    ]);
    
    return [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');
  }

  private downloadCSV(csv: string, filename: string): void {
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    window.URL.revokeObjectURL(url);
  }
}