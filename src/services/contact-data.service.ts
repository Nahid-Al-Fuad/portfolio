import { computed, Injectable, signal } from '@angular/core';
import type { ContactFormData } from '../models/contact-form-data.models';
import type { ContactInfo } from '../models/contact-info.models';

@Injectable({
  providedIn: 'root',
})
export class ContactDataService {
  private contactInfo = signal<ContactInfo>({
    phoneNumber: '+1 923 673 131',
    email: 'adam.placeholder@gmail.com',
  });

  private formData = signal<ContactFormData>({
    name: '',
    email: '',
    message: '',
  });

  contactDetails = computed(() => this.contactInfo());
  currentFormData = computed(() => this.formData());

  updateFormField(field: keyof ContactFormData, value: string): void {
    this.formData.update((current) => ({
      ...current,
      [field]: value,
    }));
  }

  submitForm(): void {
    console.log('Form submitted:', this.formData());
    this.formData.set({
      name: '',
      email: '',
      message: '',
    });
  }
}
