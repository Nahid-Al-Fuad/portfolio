import { Component, computed, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import type { MenuItem } from '../../models/menu-item.models';

@Component({
  selector: 'app-header',
  imports: [RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  private items = signal<MenuItem[]>([
    { number: '01.', label: 'About Me', route: '/about-me' },
    { number: '02.', label: 'Portfolio', route: '/portfolio' },
    { number: '03.', label: 'Services', route: '/services' },
    { number: '04.', label: 'Contact', route: '/contact' },
  ]);

  menuItems = computed(() => this.items());
}
