import { Component, computed, inject, signal } from '@angular/core';
import { ContactDataService } from '../../services/contact-data.service';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-contact',
  imports: [ButtonComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  private contactService = inject(ContactDataService);

  contactInfo = computed(() => this.contactService.contactDetails());

  name = signal('');
  email = signal('');
  message = signal('');

  updateName(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.name.set(input.value);
  }

  updateEmail(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.email.set(input.value);
  }

  updateMessage(event: Event): void {
    const textarea = event.target as HTMLTextAreaElement;
    this.message.set(textarea.value);
  }

  handleSubmit(): void {
    this.contactService.updateFormField('name', this.name());
    this.contactService.updateFormField('email', this.email());
    this.contactService.updateFormField('message', this.message());
    this.contactService.submitForm();

    this.name.set('');
    this.email.set('');
    this.message.set('');
  }
}
