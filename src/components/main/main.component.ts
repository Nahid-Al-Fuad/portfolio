import { Component } from '@angular/core';
import { AboutMeComponent } from '../about-me/about-me.component';
import { ContactComponent } from '../contact/contact.component';
import { IntroductionComponent } from '../introduction/introduction.component';
import { PortfolioComponent } from '../portfolio/portfolio.component';
import { ServicesComponent } from '../services/services.component';

@Component({
  selector: 'app-main',
  imports: [
    IntroductionComponent,
    AboutMeComponent,
    PortfolioComponent,
    ServicesComponent,
    ContactComponent,
  ],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss',
})
export class MainComponent {}
