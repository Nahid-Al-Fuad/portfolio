import { Component, inject, signal } from '@angular/core';
import { NavigationService } from '../../services/navigation.service';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-introduction',
  imports: [ButtonComponent],
  templateUrl: './introduction.component.html',
  styleUrl: './introduction.component.scss',
})
export class IntroductionComponent {
  private navService = inject(NavigationService);

  greetingText = signal("Hi there, I'm");
  fullName = signal('Nahid Al Fuad');
  roleText = signal('Senior Software Engineer');
  introductionText = signal(
    `I specialize in building intelligent systems that bridge the gap between data and user experience. With expertise in full-stack development and machine learning, I transform complex problems into elegant, scalable solutions that make a real impact.`,
  );
  buttonText = signal('Explore My Work');

  handleButtonClick(): void {
    this.navService.navigateTo('/about-me');
  }
}
