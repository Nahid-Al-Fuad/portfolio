import { Routes } from '@angular/router';
import { AboutMeComponent } from '../components/about-me/about-me.component';
import { ContactComponent } from '../components/contact/contact.component';
import { MainComponent } from '../components/main/main.component';
import { PortfolioComponent } from '../components/portfolio/portfolio.component';
import { ServicesComponent } from '../components/services/services.component';

export const routes: Routes = [
  { path: '', component: MainComponent, pathMatch: 'full' },
  { path: 'about-me', component: AboutMeComponent },
  { path: 'portfolio', component: PortfolioComponent },
  { path: 'services', component: ServicesComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '' },
];
