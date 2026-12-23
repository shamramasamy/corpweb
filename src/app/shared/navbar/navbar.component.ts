import { Component, HostListener, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { ThemeService } from '../../core/services/theme.service';

@Component({ selector: 'app-navbar', standalone: true, imports: [NgClass], templateUrl: './navbar.component.html', styleUrl: './navbar.component.css' })
export class NavbarComponent {
  readonly menuOpen = signal(false);
  readonly scrolled = signal(false);
  constructor(readonly theme: ThemeService) {}
  @HostListener('window:scroll') onScroll(): void { this.scrolled.set(window.scrollY > 24); }
  closeMenu(): void { this.menuOpen.set(false); }
  toggleMenu(): void { this.menuOpen.update(value => !value); }
}
