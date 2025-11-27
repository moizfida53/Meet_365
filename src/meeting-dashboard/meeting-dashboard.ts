import { Component, OnInit, OnDestroy, ViewChild, ElementRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { interval, Subscription } from 'rxjs';
import { routes } from '../app/app.routes';
import { Router } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

type AgendaStatus = 'Not Started' | 'Ongoing' | 'Completed' | 'Postponed';
type MeetingStatus = 'Not Started' | 'Running' | 'Paused' | 'Ended';
type NoteType = 'MOM' | 'ActionItem';
type ParticipantStatus = 'Accepted' | 'Pending' | 'Rejected';

interface AgendaItem {
  id: string;
  title: string;
  status: AgendaStatus;
  duration?: number; // in seconds
  startTime?: Date;
}

interface Note {
  id: string;
  agendaId: string;
  agendaTitle: string;
  type: NoteType;
  title: string;
  description: string;
  associatedMembers?: string[];
  dueDate?: Date;
  timestamp: string;
  createdAt: Date;
}

interface Participant {
  id: string;
  name: string;
  status: ParticipantStatus;
  attendance: boolean;
}

interface ActionItemForm {
  title: string;
  description: string;
  associatedMembers: string;
  dueDate?: Date;
}

interface MOMForm {
  title: string;
  description: string;
}

@Component({
  selector: 'app-meeting-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule,TranslateModule],
  templateUrl: './meeting-dashboard.html',
  styleUrls: ['./meeting-dashboard.scss']
})
export class MeetingDashboardComponent implements OnInit, OnDestroy {
    private router = inject(Router);
  private translate = inject(TranslateService);

isArabic(): boolean {
  return this.translate.currentLang === 'ar';
}
  
  // Meeting state
  meetingTitle: string = 'MEETING_DASHBOARD.INTERNAL_DELEGATIONS_DISCUSSION';
  meetingTime: string = '9:00 - 11:00';
  meetingLocation: string = 'Face to Face';
  meetingRoom: string = 'Room 3A';
  meetingStatus: MeetingStatus = 'Not Started';
  
  // Timer
  meetingElapsedTime: number = 0; // in seconds
  timerSubscription?: Subscription;
  isPaused: boolean = false;

  // Agenda items
  agendaItems: AgendaItem[] = [
    { id: '1', title: 'Agenda Item #1', status: 'Not Started' },
    { id: '2', title: 'Agenda Item #2', status: 'Not Started' },
    { id: '3', title: 'Agenda Item #3', status: 'Not Started' },
    { id: '4', title: 'Agenda Item #4', status: 'Not Started' },
    { id: '5', title: 'Agenda Item #5', status: 'Not Started' }
  ];

  // Current active agenda
  activeAgendaId: string | null = null;
  activeAgendaDuration: number = 0; // in seconds

  // Notes
  notes: Note[] = [];
  showNoteForm: boolean = false;
  currentNoteType: NoteType = 'ActionItem';

  // Forms
  actionItemForm: ActionItemForm = {
    title: '',
    description: '',
    associatedMembers: ''
  };

  momForm: MOMForm = {
    title: '',
    description: ''
  };

  // Participants
  participants: Participant[] = [
    { id: '1', name: 'Islam Nasr', status: 'Accepted', attendance: true },
    { id: '2', name: 'Sophia Kim', status: 'Pending', attendance: true },
    { id: '3', name: 'Mia Zhang', status: 'Accepted', attendance: true },
    { id: '4', name: 'Noah Johnson', status: 'Accepted', attendance: true },
    { id: '5', name: 'Ethan Brown', status: 'Pending', attendance: false },
    { id: '6', name: 'Liam Patel', status: 'Rejected', attendance: false },
    { id: '7', name: 'Olivia Smith', status: 'Rejected', attendance: false },
    { id: '8', name: 'Ava Davis', status: 'Pending', attendance: false }
  ];

  // UI state
  showStatusMenu: boolean = false;
  activeTab: 'actionItems' | 'mom' = 'actionItems';

  constructor() {}

  ngOnInit(): void {
    // Initialize component
  }

  ngOnDestroy(): void {
    this.stopTimer();
  }

  // Meeting control
  startMeeting(): void {
    if (this.meetingStatus === 'Not Started') {
      this.meetingStatus = 'Running';
      this.startTimer();
    }
  }

  pauseMeeting(): void {
    if (this.meetingStatus === 'Running') {
      this.meetingStatus = 'Paused';
      this.isPaused = true;
      this.stopTimer();
    }
  }

  resumeMeeting(): void {
    if (this.meetingStatus === 'Paused') {
      this.meetingStatus = 'Running';
      this.isPaused = false;
      this.startTimer();
    }
  }

  endMeeting(): void {
    if (confirm('Are you sure you want to end this meeting?')) {
      this.meetingStatus = 'Ended';
      this.stopTimer();
      if (this.activeAgendaId) {
        this.completeAgendaItem(this.activeAgendaId);
      }
       this.router.navigate(['/added-documents']);
    }
  }

  // Timer management
  private startTimer(): void {
    this.timerSubscription = interval(1000).subscribe(() => {
      this.meetingElapsedTime++;
      if (this.activeAgendaId) {
        this.activeAgendaDuration++;
      }
    });
  }

  private stopTimer(): void {
    if (this.timerSubscription) {
      this.timerSubscription.unsubscribe();
    }
  }

  // Agenda management
  startAgendaItem(id: string): void {
    if (this.meetingStatus === 'Not Started') {
      this.startMeeting();
    }

    const item = this.agendaItems.find(a => a.id === id);
    if (item && item.status === 'Not Started') {
      // Complete previous item if exists
      if (this.activeAgendaId) {
        this.completeAgendaItem(this.activeAgendaId);
      }

      item.status = 'Ongoing';
      item.startTime = new Date();
      this.activeAgendaId = id;
      this.activeAgendaDuration = 0;
      this.showNoteForm = true;
    }
  }

  completeAgendaItem(id: string): void {
    const item = this.agendaItems.find(a => a.id === id);
    if (item) {
      item.status = 'Completed';
      item.duration = this.activeAgendaDuration;
      if (this.activeAgendaId === id) {
        this.activeAgendaId = null;
        this.activeAgendaDuration = 0;
        this.showNoteForm = false;
        this.resetForms();
      }
    }
  }

  postponeAgendaItem(id: string): void {
    const item = this.agendaItems.find(a => a.id === id);
    if (item) {
      item.status = 'Postponed';
      if (this.activeAgendaId === id) {
        this.activeAgendaId = null;
        this.activeAgendaDuration = 0;
        this.showNoteForm = false;
        this.resetForms();
      }
    }
  }

  getAgendaStatusColor(status: AgendaStatus): string {
    const colors = {
      'Not Started': 'text-dark',
      'Ongoing': 'text-primary',
      'Completed': 'text-success',
      'Postponed': 'text-warning'
    };
    return colors[status] || 'text-dark';
  }

  // Note management
  selectNoteType(type: NoteType): void {
    this.currentNoteType = type;
  }

  addActionItem(): void {
    if (!this.activeAgendaId || !this.actionItemForm.title.trim()) return;

    const activeAgenda = this.agendaItems.find(a => a.id === this.activeAgendaId);
    if (!activeAgenda) return;

    const members = this.actionItemForm.associatedMembers
      .split(',')
      .map(m => m.trim())
      .filter(m => m.length > 0);

    const note: Note = {
      id: Date.now().toString(),
      agendaId: this.activeAgendaId,
      agendaTitle: activeAgenda.title,
      type: 'ActionItem',
      title: this.actionItemForm.title,
      description: this.actionItemForm.description,
      associatedMembers: members.length > 0 ? members : undefined,
      dueDate: this.actionItemForm.dueDate,
      timestamp: this.formatTime(this.activeAgendaDuration),
      createdAt: new Date()
    };

    this.notes.push(note);
    this.resetActionItemForm();
  }

  addMOM(): void {
    if (!this.activeAgendaId || !this.momForm.title.trim()) return;

    const activeAgenda = this.agendaItems.find(a => a.id === this.activeAgendaId);
    if (!activeAgenda) return;

    const note: Note = {
      id: Date.now().toString(),
      agendaId: this.activeAgendaId,
      agendaTitle: activeAgenda.title,
      type: 'MOM',
      title: this.momForm.title,
      description: this.momForm.description,
      timestamp: this.formatTime(this.activeAgendaDuration),
      createdAt: new Date()
    };

    this.notes.push(note);
    this.resetMOMForm();
  }

  deleteNote(id: string): void {
    this.notes = this.notes.filter(n => n.id !== id);
  }

  get actionItemNotes(): Note[] {
    return this.notes.filter(n => n.type === 'ActionItem');
  }

  get momNotes(): Note[] {
    return this.notes.filter(n => n.type === 'MOM');
  }

  get actionItemCount(): number {
    return this.actionItemNotes.length;
  }

  get momCount(): number {
    return this.momNotes.length;
  }

  // Participant management
  toggleAttendance(id: string): void {
    const participant = this.participants.find(p => p.id === id);
    if (participant) {
      participant.attendance = !participant.attendance;
    }
  }

  get attendingParticipants(): Participant[] {
    return this.participants.filter(p => p.attendance);
  }

  // Utility methods
  formatTime(seconds: number): string {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${this.pad(hours)}:${this.pad(minutes)}:${this.pad(secs)}`;
  }

  private pad(num: number): string {
    return num.toString().padStart(2, '0');
  }

  private resetForms(): void {
    this.resetActionItemForm();
    this.resetMOMForm();
  }

  private resetActionItemForm(): void {
    this.actionItemForm = {
      title: '',
      description: '',
      associatedMembers: ''
    };
  }

  private resetMOMForm(): void {
    this.momForm = {
      title: '',
      description: ''
    };
  }

  toggleStatusMenu(): void {
    this.showStatusMenu = !this.showStatusMenu;
  }

  // TrackBy functions
  trackByAgendaId(index: number, item: AgendaItem): string {
    return item.id;
  }

  trackByNoteId(index: number, note: Note): string {
    return note.id;
  }

  trackByParticipantId(index: number, participant: Participant): string {
    return participant.id;
  }

  // Export functionality
  exportNotes(): void {
    const csv = this.generateNotesCSV();
    this.downloadCSV(csv, `meeting-notes-${new Date().toISOString()}.csv`);
  }

  private generateNotesCSV(): string {
    const headers = ['Type', 'Agenda', 'Title', 'Description', 'Members', 'Timestamp'];
    const rows = this.notes.map(n => [
      n.type,
      n.agendaTitle,
      n.title,
      n.description,
      n.associatedMembers?.join('; ') || '',
      n.timestamp
    ]);
    
    return [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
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

  @ViewChild('dateInput') dateInput!: ElementRef<HTMLInputElement>;

openDatePicker() {
  this.dateInput.nativeElement.showPicker(); // opens the native calendar
}

}