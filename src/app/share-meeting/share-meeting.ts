import { Component, OnInit, OnDestroy, ViewChild, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, AbstractControl, ValidationErrors, Validators } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime, takeUntil } from 'rxjs/operators';

/**
 * Interface for Recipient object
 * @interface Recipient
 */
interface Recipient {
  id: string;
  name: string;
  contact: string;
  sharingVia: 'email' | 'sms';
  timestamp?: number;
}

/**
 * Interface for Form state management
 * @interface FormState
 */
interface FormState {
  isValid: boolean;
  isDirty: boolean;
  errors: Record<string, any>;
}

/**
 * Custom Modal Service - No external dependencies
 */
class ModalService {
  private isOpen = false;
  private onClose$ = new Subject<boolean>();

  open(): { result: Promise<void>; close: () => void; dismiss: () => void } {
    this.isOpen = true;
    return {
      result: new Promise((resolve, reject) => {
        this.onClose$.pipe().subscribe(success => {
          if (success) resolve();
          else reject();
        });
      }),
      close: () => {
        this.isOpen = false;
        this.onClose$.next(true);
      },
      dismiss: () => {
        this.isOpen = false;
        this.onClose$.next(false);
      }
    };
  }

  isModalOpen(): boolean {
    return this.isOpen;
  }
}

/**
 * Standalone Share Meeting Documents Component
 * Handles sharing meeting documents with recipients via email or SMS
 * with advanced reactive forms, modal dialogs, and persistent storage
 * No external UI library dependencies - Pure Angular
 */
@Component({
  selector: 'app-share-meeting-documents',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './share-meeting.html',
  styleUrls: ['./share-meeting.scss']
})
export class ShareMeetingDocumentsComponent implements OnInit, OnDestroy {
  // Template references
  @ViewChild('shareModal') shareModal!: TemplateRef<any>;

  // Reactive form
  shareForm!: FormGroup;

  // Component state
  recipients: Recipient[] = [];
  isSubmitting = false;
  isModalOpen = false;
  currentRecipientIndex = 0;
  formState: FormState = {
    isValid: false,
    isDirty: false,
    errors: {}
  };

  // Modal Service instance
  private readonly modalService = new ModalService();

  // RxJS Subject for cleanup
  private readonly destroy$ = new Subject<void>();

  // Configuration constants
  private readonly STORAGE_KEY = 'meeting_recipients_v1';
  private readonly EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  private readonly PHONE_PATTERN = /^(\+?1[-.\s]?)?\(?[0-9]{3}\)?[-.\s]?[0-9]{3}[-.\s]?[0-9]{4}$/;
  private readonly MAX_RECIPIENTS = 50;
  private readonly DEBOUNCE_TIME = 300;
  private readonly ANIMATION_DURATION = 500;

  constructor(private readonly fb: FormBuilder) {
    this.initializeForm();
  }

  /**
   * Angular lifecycle hook - initialization
   */
  ngOnInit(): void {
    this.setupFormValueChanges();
    this.loadRecipientsFromStorage();
  }

  /**
   * Angular lifecycle hook - cleanup
   */
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Initialize form with default structure
   * @private
   */
  private initializeForm(): void {
    this.shareForm = this.fb.group({
      recipients: this.fb.array([this.createRecipientFormGroup()])
    });
  }

  /**
   * Create individual recipient form group
   * @private
   * @returns FormGroup
   */
  private createRecipientFormGroup(): FormGroup {
    return this.fb.group({
      name: [
        '',
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(100)
        ]
      ],
      sharingVia: ['email', Validators.required],
      contact: ['', this.createContactValidator()]
    });
  }

  /**
   * Create dynamic contact validator based on sharing method
   * @private
   * @returns Validator function
   */
  private createContactValidator() {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return { required: true };
      }

      const parent = control.parent;
      if (!parent) {
        return null;
      }

      const sharingVia = parent.get('sharingVia')?.value;

      if (sharingVia === 'email') {
        return this.EMAIL_PATTERN.test(control.value) ? null : { invalidEmail: true };
      } else if (sharingVia === 'sms') {
        return this.PHONE_PATTERN.test(control.value) ? null : { invalidPhone: true };
      }

      return null;
    };
  }

  /**
   * Setup form value changes subscription
   * @private
   */
  private setupFormValueChanges(): void {
    this.shareForm.statusChanges
      .pipe(
        debounceTime(this.DEBOUNCE_TIME),
        takeUntil(this.destroy$)
      )
      .subscribe(() => {
        this.updateFormState();
      });

    // Initial state
    this.updateFormState();
  }

  /**
   * Update form state
   * @private
   */
  private updateFormState(): void {
    this.formState = {
      isValid: this.shareForm.valid,
      isDirty: this.shareForm.dirty,
      errors: this.collectFormErrors()
    };
  }

  /**
   * Collect all form errors
   * @private
   * @returns Record of errors
   */
  private collectFormErrors(): Record<string, any> {
    const errors: Record<string, any> = {};
    const recipientsArray = this.getRecipientsFormArray();

    for (let index = 0; index < recipientsArray.length; index++) {
      const group = recipientsArray.at(index);
      const groupErrors: Record<string, any> = {};

      if (group instanceof FormGroup) {
        Object.keys(group.controls).forEach((key: string) => {
          const control = group.get(key);
          if (control?.errors) {
            groupErrors[key] = control.errors;
          }
        });
      }

      if (Object.keys(groupErrors).length > 0) {
        errors[`recipient_${index}`] = groupErrors;
      }
    }

    return errors;
  }

  /**
   * Get recipients form array
   * @returns FormArray
   */
  getRecipientsFormArray(): FormArray {
    return this.shareForm.get('recipients') as FormArray;
  }

  /**
   * Get recipients form array as controls array
   * @returns AbstractControl[] for template iteration
   */
  getRecipientsFormControls(): AbstractControl[] {
    return this.getRecipientsFormArray().controls;
  }

  /**
   * Get specific recipient form group
   * @param index - Index of recipient
   * @returns FormGroup or null
   */
  getRecipientGroup(index: number): FormGroup | null {
    const formArray = this.shareForm.get('recipients') as FormArray;
    return formArray?.at(index) as FormGroup || null;
  }

  /**
   * Handle sharing via dropdown change
   * @param index - Recipient index
   */
  onSharingViaChange(index: number): void {
    const group = this.getRecipientGroup(index);
    if (!group) return;

    const contactControl = group.get('contact');
    if (contactControl) {
      contactControl.reset();
      contactControl.updateValueAndValidity();
    }
  }

  /**
   * Add new recipient form group
   */
  addRecipient(): void {
    const formArray = this.getRecipientsFormArray();
    
    if (formArray.length >= this.MAX_RECIPIENTS) {
      console.warn(`Maximum ${this.MAX_RECIPIENTS} recipients allowed`);
      return;
    }

    formArray.push(this.createRecipientFormGroup());
  }

  /**
   * Remove recipient from form
   * @param index - Recipient index
   */
  removeRecipient(index: number): void {
    const formArray = this.getRecipientsFormArray();

    if (formArray.length > 1) {
      formArray.removeAt(index);
    }
  }

  /**
   * Open share modal dialog
   */
  openShareModal(): void {
    this.currentRecipientIndex = 0;
    this.initializeForm();
    this.isModalOpen = true;

    // Trigger any modal animations through change detection
    const modalElement = document.querySelector('.modal-backdrop-custom');
    if (modalElement) {
      modalElement.classList.add('show');
    }
  }

  /**
   * Close modal with animation
   * @private
   */
  private closeModal(): void {
    this.isModalOpen = false;
    const modalElement = document.querySelector('.modal-backdrop-custom');
    if (modalElement) {
      modalElement.classList.remove('show');
    }
  }

  /**
   * Confirm and submit share form
   */
  onShareConfirm(): void {
    if (!this.shareForm.valid) {
      this.markFormGroupTouched(this.shareForm);
      return;
    }

    this.isSubmitting = true;

    // Simulate network delay
    setTimeout(() => {
      try {
        const recipientsFormArray = this.getRecipientsFormArray();
        const newRecipients: Recipient[] = recipientsFormArray.value.map(
          (recipient: any, index: number) => ({
            id: this.generateUniqueId(),
            name: recipient.name.trim(),
            contact: recipient.contact.trim(),
            sharingVia: recipient.sharingVia,
            timestamp: Date.now()
          })
        );

        // Add new recipients
        this.recipients = [...this.recipients, ...newRecipients];

        // Save to storage
        this.saveRecipientsToStorage();

        // Close modal
        this.isSubmitting = false;
        this.closeModal();
      } catch (error) {
        console.error('Error sharing documents:', error);
        this.isSubmitting = false;
      }
    }, this.ANIMATION_DURATION);
  }

  /**
   * Cancel and close modal
   */
  onCancel(): void {
    this.initializeForm();
    this.closeModal();
  }

  /**
   * Close modal on backdrop click
   */
  onBackdropClick(): void {
    this.onCancel();
  }

  /**
   * Delete recipient from list
   * @param id - Recipient ID
   */
  deleteRecipient(id: string): void {
    this.recipients = this.recipients.filter(r => r.id !== id);
    this.saveRecipientsToStorage();
  }

  /**
   * Mark all form controls as touched
   * @private
   * @param formGroup - Form group to mark
   */
  private markFormGroupTouched(formGroup: FormGroup | FormArray): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);

      if (control instanceof FormArray || control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      } else {
        control?.markAsTouched();
      }
    });
  }

  /**
   * Get contact input placeholder
   * @param sharingVia - Sharing method
   * @returns Placeholder text
   */
  getContactPlaceholder(sharingVia: string): string {
    return sharingVia === 'email'
      ? "Enter recipient's email address"
      : "Enter recipient's phone number";
  }

  /**
   * Get contact input type
   * @param sharingVia - Sharing method
   * @returns Input type
   */
  getContactInputType(sharingVia: string): string {
    return sharingVia === 'email' ? 'email' : 'tel';
  }

  /**
   * Get contact label
   * @param sharingVia - Sharing method
   * @returns Label text
   */
  getContactLabel(sharingVia: string): string {
    return sharingVia === 'email' ? 'Email Address' : 'Phone Number';
  }

  /**
   * Check if recipient has errors
   * @param index - Recipient index
   * @returns boolean
   */
  hasRecipientErrors(index: number): boolean {
    const group = this.getRecipientGroup(index);
    return group ? group.invalid && (group.dirty || group.touched) : false;
  }

  /**
   * Generate unique ID
   * @private
   * @returns Unique ID string
   */
  private generateUniqueId(): string {
    return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Save recipients to local storage
   * @private
   */
  private saveRecipientsToStorage(): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.recipients));
    } catch (error) {
      console.error('Error saving to storage:', error);
    }
  }

  /**
   * Load recipients from local storage
   * @private
   */
  private loadRecipientsFromStorage(): void {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        this.recipients = JSON.parse(stored);
      }
    } catch (error) {
      console.error('Error loading from storage:', error);
      this.recipients = [];
    }
  }

  /**
   * Export recipients data
   * @returns Array of recipients
   */
  exportRecipients(): Recipient[] {
    return [...this.recipients];
  }

  /**
   * Clear all recipients
   */
  clearAllRecipients(): void {
    if (confirm('Are you sure you want to clear all recipients?')) {
      this.recipients = [];
      this.saveRecipientsToStorage();
    }
  }

  /**
   * Track by function for ngFor optimization
   * @param index - Item index
   * @returns Tracking identifier
   */
  trackByIndex(index: number): number {
    return index;
  }

  /**
   * Track by recipient ID for optimized rendering
   * @param _index - Item index
   * @param item - Recipient item
   * @returns Tracking identifier
   */
  trackByRecipientId(_index: number, item: Recipient): string {
    return item.id;
  }

  /**
   * Check if form array length is greater than 1
   * @param index - Current index
   * @returns boolean
   */
  canRemoveRecipient(index: number): boolean {
    return this.getRecipientsFormArray().length > 1;
  }

  /**
   * Get error message for field
   * @param controlName - Control name
   * @param index - Form array index
   * @returns Error message or empty string
   */
  getErrorMessage(controlName: string, index: number): string {
    const control = this.getRecipientGroup(index)?.get(controlName);

    if (!control?.errors || !control?.touched) {
      return '';
    }

    if (control.errors['required']) {
      return `${controlName.charAt(0).toUpperCase() + controlName.slice(1)} is required`;
    }

    if (control.errors['minlength']) {
      return `${controlName} must be at least ${control.errors['minlength'].requiredLength} characters`;
    }

    if (control.errors['invalidEmail']) {
      return 'Please enter a valid email address';
    }

    if (control.errors['invalidPhone']) {
      return 'Please enter a valid phone number';
    }

    return 'Invalid input';
  }
}