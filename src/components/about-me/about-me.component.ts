import { Component, inject, signal } from '@angular/core';
import { NavigationService } from '../../services/navigation.service';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-about-me',
  imports: [ButtonComponent],
  templateUrl: './about-me.component.html',
  styleUrl: './about-me.component.scss',
})
export class AboutMeComponent {
  private navService = inject(NavigationService);

  sectionLabel = signal('Learn more');
  sectionTitle = signal('About Me');
  paragraph1 = signal(
    `I'm a passionate software developer with a strong interest in building efficient and user-friendly applications. My journey into coding started with a curiosity for technology and problem-solving.`
  );
  paragraph2 = signal(
    `Over the years, I've worked on various projects, gaining experience in web and mobile development. I enjoy learning new technologies and improving my skills to create high-quality software solutions.`
  );
  paragraph3 = signal(
    `Currently, I focus on developing accessible and scalable applications, ensuring a seamless experience for users. I'm always eager to take on new challenges and collaborate with like-minded individuals.`
  );
  buttonText = signal('View Projects');

  handleButtonClick(): void {
    this.navService.navigateTo('/portfolio');
  }
}
