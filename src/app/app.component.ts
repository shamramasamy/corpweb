import { Component, HostListener, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/navbar/navbar.component';
import { FooterComponent } from './shared/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  readonly progress = signal(0);
  readonly showTop = signal(false);

  @HostListener('window:scroll') onScroll(): void {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    this.progress.set(scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0);
    this.showTop.set(window.scrollY > 500);
  }

  backToTop(): void { window.scrollTo({ top: 0, behavior: 'smooth' }); }
}
