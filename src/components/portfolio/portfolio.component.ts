import { Component, computed, inject } from '@angular/core';
import { PortfolioDataService } from '../../services/portfolio-data.service';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-portfolio',
  imports: [ButtonComponent],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.scss',
})
export class PortfolioComponent {
  private dataService = inject(PortfolioDataService);

  projects = computed(() => this.dataService.allProjects());

  handleProjectClick(projectId: string): void {
    console.log('Project clicked:', projectId);
  }
}
