import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ShareMeeting } from "../share-meeting/share-meeting";

interface SvgPath {
  d: string;
  stroke?: string;
  fill?: string;
  // ... any other SVG path attributes
}
interface InfoCard {
  icon: string | string[];
  label: string;
  value: string;
  bgColor: string;
  border?: string;
}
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
  selector: 'app-meeting-details',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslateModule, ShareMeeting],
  templateUrl: './added-documents.html',
  styleUrls: ['./added-documents.scss']
})
export class AddedDocuments {
  participantsExpanded = false;
  agendaExpanded = false;
  copiedLink = '';

  // SVG Paths
  svgPaths = {
    arrowRight: "M9 16.5C13.1421 16.5 16.5 13.1421 16.5 9C16.5 4.85786 13.1421 1.5 9 1.5C4.85786 1.5 1.5 4.85786 1.5 9C1.5 13.1421 4.85786 16.5 9 16.5Z M9 6L12 9M12 9L9 12M12 9H6",
    calendar: "M3.83333 0.5V2.5M9.16667 0.5V2.5M0.833333 5.22666H12.1667M8.96314 8.30001H8.96912M8.96314 10.3H8.96912M6.49699 8.30001H6.50298M6.49699 10.3H6.50298M4.02954 8.30001H4.03553M4.02954 10.3H4.03553M12.5 4.83333V10.5C12.5 12.5 11.5 13.8333 9.16667 13.8333H3.83333C1.5 13.8333 0.5 12.5 0.5 10.5V4.83333C0.5 2.83333 1.5 1.5 3.83333 1.5H9.16667C11.5 1.5 12.5 2.83333 12.5 4.83333Z",
    clock: "M7.5 13.5C10.8137 13.5 13.5 10.8137 13.5 7.5C13.5 4.18629 10.8137 1.5 7.5 1.5C4.18629 1.5 1.5 4.18629 1.5 7.5C1.5 10.8137 4.18629 13.5 7.5 13.5Z M7.5 4.125V7.5H10.125",
  location: "M8 0C4.686 0 2 2.686 2 6c0 4.5 6 10 6 10s6-5.5 6-10c0-3.314-2.686-6-6-6zm0 9a3 3 0 1 1 0-6 3 3 0 0 1 0 6z",
    hashtag: "M1 4.33333H12.3333 M1 8.66667H12.3333 M4.33333 1V12.3333 M9 1V12.3333",
    tickCircle: "M7.5 13.5C10.8137 13.5 13.5 10.8137 13.5 7.5C13.5 4.18629 10.8137 1.5 7.5 1.5C4.18629 1.5 1.5 4.18629 1.5 7.5C1.5 10.8137 4.18629 13.5 7.5 13.5Z M5.0625 7.5L6.75 9.1875L9.9375 6",
    arrowDown: "M9 1.5C13.1421 1.5 16.5 4.85786 16.5 9C16.5 13.1421 13.1421 16.5 9 16.5C4.85786 16.5 1.5 13.1421 1.5 9C1.5 4.85786 4.85786 1.5 9 1.5Z M12 9L9 12M9 12L6 9M9 12V6",
    edit: "M12.06 7.32L7.32 12.06C6.78 12.6 6.12 12.87 5.34 12.87C3.78 12.87 2.52 11.61 2.52 10.05C2.52 9.27 2.79 8.61 3.33 8.07L8.07 3.33C9 2.4 10.53 2.4 11.46 3.33C12.39 4.26 12.39 5.79 11.46 6.72 M1.95 13.44L20.04 13.44",
    videoPlay: "M2.52 7.11H21.48M8.52 2.11V6.97M15.48 2.11V6.52M22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22H15C20 22 22 20 22 15ZM9.75 13.25C9.75 11.71 10.84 11.08 12.17 11.85L14.25 13.05C15.58 13.82 15.58 15.08 14.25 15.85L12.17 17.05C10.84 17.82 9.75 17.19 9.75 15.65V13.25Z",
    copy: "M12 1.5H6C3 1.5 1.5 3 1.5 6V12C1.5 15 3 16.5 6 16.5H12C15 16.5 16.5 15 16.5 12V6C16.5 3 15 1.5 12 1.5ZM5.25 11.25H9.75M5.25 6.75H12.75",
    document: "M6.25 1.5H12.75C16.5 1.5 18 3 18 6.75V13.25C18 17 16.5 18.5 12.75 18.5H6.25C2.5 18.5 1 17 1 13.25V6.75C1 3 2.5 1.5 6.25 1.5ZM6.25 10.75H12.75M6.25 6.5H12.75",
    send: "M7.98958 1.5L2.60208 4.8075C1.14583 5.685 1.14583 7.8225 2.60208 8.7L7.98958 12.0075C8.71458 12.4425 9.79458 12.4425 10.5121 12.0075L15.8921 8.7C17.3483 7.8225 17.3483 5.685 15.8921 4.8075L10.5121 1.5C9.79458 1.065 8.71458 1.065 7.98958 1.5Z"
  };




  infoCards: InfoCard[] = [
    { icon: this.svgPaths.calendar, label: 'meetingDate', value: '28/10/2025', bgColor: 'bg-light' },
    { icon: this.svgPaths.clock, label: 'meetingTime', value: '9:00 - 11:00', bgColor: 'bg-light' },
    { icon: this.svgPaths.location, label: 'faceToFaceMeeting', value: 'Room 5A', bgColor: 'bg-light' },
    { icon: this.svgPaths.hashtag, label: 'meetingCode', value: 'MM-0123', bgColor: 'bg-light' },
    { icon: this.svgPaths.tickCircle, label: 'status', value: 'Completed', bgColor: 'bg-success-subtle', border: 'border-dark' }
  ];

  toggleParticipants(): void {
    this.participantsExpanded = !this.participantsExpanded;
  }

  toggleAgenda(): void {
    this.agendaExpanded = !this.agendaExpanded;
  }

  copyToClipboard(type: string, text: string): void {
    navigator.clipboard.writeText(text).then(() => {
      this.copiedLink = type;
      setTimeout(() => {
        this.copiedLink = '';
      }, 2000);
    });
  }










  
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