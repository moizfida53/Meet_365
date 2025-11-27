import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

interface Recipient {
  name: string;
  sharingVia: 'email' | 'sms';
  contact: string;
}

@Component({
  selector: 'app-share-meeting',
  standalone: true,
  imports: [CommonModule, FormsModule,TranslateModule],
  templateUrl: './share-meeting.html',
  styleUrls: ['./share-meeting.scss']
})
export class ShareMeeting {
  isModalOpen = false;
  hasSharedDocuments = false;
    private translate = inject(TranslateService);

  isArabic(): boolean {
  return this.translate.currentLang === 'ar';
}
  recipients: Recipient[] = [];
  newRecipients: Array<{
    name: string;
    sharingVia: 'email' | 'sms';
    contact: string;
  }> = [
    { name: '', sharingVia: 'email', contact: '' },
    { name: '', sharingVia: 'sms', contact: '' }
  ];

  openModal(): void {
    this.isModalOpen = true;
    // Reset form
    this.newRecipients = [
      { name: '', sharingVia: 'email', contact: '' },
      { name: '', sharingVia: 'sms', contact: '' }
    ];
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  addRecipient(): void {
    this.newRecipients.push({ name: '', sharingVia: 'email', contact: '' });
  }

  removeRecipient(index: number): void {
    if (this.newRecipients.length > 1) {
      this.newRecipients.splice(index, 1);
    }
  }

  shareDocuments(): void {
    // Filter out empty recipients
    const validRecipients = this.newRecipients.filter(
      r => r.name.trim() && r.contact.trim()
    );
    
    if (validRecipients.length > 0) {
      this.recipients = [...this.recipients, ...validRecipients];
      this.hasSharedDocuments = true;
      this.closeModal();
    }
  }

  getPlaceholder(sharingVia: 'email' | 'sms'): string {
    return sharingVia === 'email' 
      ? "ENTER_RECIPIENT_EMAIL"
      : "ENTER_RECIPIENT_PHONE";
  }

  getContactLabel(sharingVia: 'email' | 'sms'): string {
    return sharingVia === 'email' ? 'Email Address' : 'Phone Number';
  }
}
