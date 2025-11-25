import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from "@angular/router";
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-meeting-details',
  standalone: true,
  imports: [CommonModule, FormsModule ,TranslateModule],
  templateUrl: './meeting-details.html',
  styleUrls: ['./meeting-details.scss']
})
export class MeetingDetailsComponent {
  private router = inject(Router);
constructor(private translate: TranslateService) {}

isArabic(): boolean {
  return this.translate.currentLang === 'ar';
}
openPicker(input: HTMLInputElement): void {
  input.showPicker?.();   // modern browsers
  input.focus();          // fallback
}

  // Form data
  meetingTopic: string = '';
  meetingDate: string = '';
  startTime: string = '';
  endTime: string = '';
  meetingLevel: string = 'Private';
  meetingType: string = 'Face to Face';
  building: string = '';
  meetingRoom: string = '';

  // Feature toggles
  features = {
    coffeeAndTea: true,
    receptionist: false,
    valetParking: false,
    itDepartment: true
  };


  // Dropdown options
  meetingLevels = ['Private', 'Public', 'Confidential'];
  meetingTypes = ['Face to Face', 'Virtual', 'Hybrid'];

  // User profile dropdown
  showProfileMenu: boolean = false;

  toggleFeature(feature: keyof typeof this.features): void {
    this.features[feature] = !this.features[feature];
  }

  toggleProfileMenu(): void {
    this.showProfileMenu = !this.showProfileMenu;
  }

  saveAsDraft(): void {
    console.log('Saving as draft...', this.getFormData());
  }

  nextStep(): void {
    console.log('Moving to next step...', this.getFormData());
    this.router.navigate(['/new-meeting/agenda-items']); // ✅ navigate to route
  }

  private getFormData() {
    return {
      meetingTopic: this.meetingTopic,
      meetingDate: this.meetingDate,
      startTime: this.startTime,
      endTime: this.endTime,
      meetingLevel: this.meetingLevel,
      meetingType: this.meetingType,
      building: this.building,
      meetingRoom: this.meetingRoom,
      features: this.features
    };
  }
}