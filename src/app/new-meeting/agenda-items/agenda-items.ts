import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

interface AgendaItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  presenter: string;
}

@Component({
  selector: 'app-agenda-items',
  standalone: true,
  imports: [CommonModule, FormsModule,TranslateModule],
  templateUrl: './agenda-items.html',
  styleUrls: ['./agenda-items.scss']
})
export class AgendaItemsComponent {
  private router = inject(Router);
  private translate = inject(TranslateService);

isArabic(): boolean {
  return this.translate.currentLang === 'ar';
}
  
  // Progress steps
  steps = [
    { label: 'Meeting Details', completed: true, active: false },
    { label: 'Agenda Items', completed: true, active: true },
    { label: 'Invitation Message', completed: false, active: false }
  ];

  // Duration options
  durationOptions = [
    '5 Minutes',
    '10 Minutes',
    '15 Minutes',
    '20 Minutes',
    '30 Minutes',
    '45 Minutes',
    '60 Minutes',
    '90 Minutes',
    '120 Minutes'
  ];

  // Agenda items list
  agendaItems: AgendaItem[] = [
    {
      id: '1',
      title: '',
      description: '',
      duration: '5 Minutes',
      presenter: ''
    },
    {
      id: '2',
      title: '',
      description: '',
      duration: '20 Minutes',
      presenter: ''
    }
  ];

  // User profile dropdown
  showProfileMenu: boolean = false;

  constructor() {}

  addAgendaItem(): void {
    const newItem: AgendaItem = {
      id: Date.now().toString(),
      title: '',
      description: '',
      duration: '5 Minutes',
      presenter: ''
    };
    this.agendaItems.push(newItem);
  }

  removeAgendaItem(id: string): void {
    this.agendaItems = this.agendaItems.filter(item => item.id !== id);
  }

  toggleProfileMenu(): void {
    this.showProfileMenu = !this.showProfileMenu;
  }

  saveAsDraft(): void {
    console.log('Saving as draft...', this.agendaItems);
  }

  goBack(): void {
    console.log('Going back to previous step...');
 this.router.navigate(['new-meeting/meeting-details']).then(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  }

  nextStep(): void {
    console.log('Moving to next step...', this.agendaItems);
        this.router.navigate(['new-meeting/invitation-Message']).then(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }); // ✅ navigate to route

  }

  trackByAgendaId(index: number, item: AgendaItem): string {
    return item.id;
  }
}