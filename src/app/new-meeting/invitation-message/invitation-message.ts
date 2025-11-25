import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
interface Participant {
  id: string;
  name: string;
  invitationMethod: 'Email' | 'SMS' | 'WhatsApp';
  contact: string;
}

@Component({
  selector: 'app-invitation-message',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TranslateModule],
  templateUrl: './invitation-message.html',
  styleUrl: './invitation-message.scss',
})
export class InvitationMessageComponent {
  private router = inject(Router);
  private translate = inject(TranslateService);
  // Progress steps
  steps = [
    { label: 'Meeting Details', completed: true, active: false },
    { label: 'Agenda Items', completed: true, active: false },
    { label: 'Invitation Message', completed: true, active: true },
  ];
isArabic(): boolean {
  return this.translate.currentLang === 'ar';
}
  
  // Invitation message
  invitationMessage: string = '';
  attachmentFile: File | null = null;
  attachmentFileName: string = 'INVITATION_MESSAGE.FIELDS.NO_FILE';

  // Invitation methods
  invitationMethods = ['Email', 'SMS', 'WhatsApp'];

  // Participants list
  participants: Participant[] = [
    {
      id: '1',
      name: "",
      invitationMethod: 'Email',
      contact: '',
    }
  ];

  // User profile dropdown
  showProfileMenu: boolean = false;

  // File upload handler
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.attachmentFile = input.files[0];
      this.attachmentFileName = this.attachmentFile.name;
    }
  }

  triggerFileInput(): void {
    const fileInput = document.getElementById('fileUpload') as HTMLInputElement;
    if (fileInput) {
      fileInput.click();
    }
  }

  removeFile(): void {
    this.attachmentFile = null;
    this.attachmentFileName = 'INVITATION_MESSAGE.FIELDS.NO_FILE';
  }

  addParticipant(): void {
    const newParticipant: Participant = {
      id: Date.now().toString(),
      name: '',
      invitationMethod: 'Email',
      contact: '',
    };
    this.participants.push(newParticipant);
  }

  removeParticipant(id: string): void {
    this.participants = this.participants.filter((p) => p.id !== id);
  }

  updateContactLabel(participant: Participant): string {
    switch (participant.invitationMethod) {
      case 'Email':
        return this.translate.instant('INVITATION_MESSAGE.FIELDS.EMAIL_ADDRESS');
      case 'SMS':
        return this.translate.instant('INVITATION_MESSAGE.FIELDS.MOBILE_NUMBER');
      case 'WhatsApp':
        return this.translate.instant('INVITATION_MESSAGE.FIELDS.WHATSAPP_NUMBER');
      default:
        return this.translate.instant('INVITATION_MESSAGE.FIELDS.CONTACT');
    }
  }

  updateContactPlaceholder(participant: Participant): string {
    switch (participant.invitationMethod) {
      case 'Email':
        return this.translate.instant('INVITATION_MESSAGE.FIELDS.EMAIL_PLACEHOLDER');
      case 'SMS':
        return this.translate.instant('INVITATION_MESSAGE.FIELDS.MOBILE_PLACEHOLDER');
      case 'WhatsApp':
        return this.translate.instant('INVITATION_MESSAGE.FIELDS.WHATSAPP_PLACEHOLDER');
      default:
        return this.translate.instant('INVITATION_MESSAGE.FIELDS.CONTACT_PLACEHOLDER');
    }
  }

  toggleProfileMenu(): void {
    this.showProfileMenu = !this.showProfileMenu;
  }

  saveAsDraft(): void {
    console.log('Saving as draft...', this.getFormData());
  }

  goBack(): void {
    console.log('Going back to previous step...');
  }

  createMeeting(): void {
    console.log('Creating meeting and sending invitations...', this.getFormData());
    this.router.navigate(['/meeting-planned']); // ✅ navigate to route
  }

  private getFormData() {
    return {
      invitationMessage: this.invitationMessage,
      attachment: this.attachmentFile,
      participants: this.participants,
    };
  }

  trackByParticipantId(index: number, participant: Participant): string {
    return participant.id;
  }
}
