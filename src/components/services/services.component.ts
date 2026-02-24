import { Component, computed, inject } from '@angular/core';
import { NavigationService } from '../../services/navigation.service';
import { PortfolioDataService } from '../../services/portfolio-data.service';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-services',
  imports: [ButtonComponent],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss',
})
export class ServicesComponent {
  private navService = inject(NavigationService);
  private dataService = inject(PortfolioDataService);

  services = computed(() => this.dataService.allServices());

  handleButtonClick(): void {
    this.navService.navigateTo('/contact');
  }
}
