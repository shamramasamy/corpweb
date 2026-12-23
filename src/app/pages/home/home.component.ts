import { AfterViewInit, Component, OnDestroy, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  readonly titles = ['Angular Developer', 'Full Stack Developer', '.NET Developer', 'UI/UX Enthusiast'];
  readonly activeTitle = signal(0);
  readonly menuProjects = [
    { number: '01', name: 'ALMANAC Lending Management', type: 'Enterprise · Lending', description: 'Lending workflows and responsive modules supporting client, proposal, configuration, sanction and disbursement journeys.', tags: ['Angular', 'C# / .NET', 'SQL Server'], mark: 'A', tone: 'blue' },
    { number: '02', name: 'ALMANAC Treasury Plus', type: 'Enterprise · Treasury', description: 'Treasury modules and workflow-driven functionality for enterprise banking and treasury processes.', tags: ['Angular', 'C# / .NET', 'SQL Server'], mark: 'T', tone: 'violet' },
    { number: '03', name: 'Loan Management System', type: 'Corporate Lending · LMSWC', description: 'Corporate loan workflows spanning client details, proposal, product parameters, sanction and disbursement.', tags: ['Angular', 'REST API', 'SQL Server'], mark: 'L', tone: 'cyan' },
    { number: '04', name: 'Branch 360', type: 'Operations · Belstar', description: 'Branch management portal with search, dynamic tagging, role-based dashboards and Maker/Checker workflows.', tags: ['Angular', 'PrimeNG', 'REST API'], mark: 'B', tone: 'blue' },
    { number: '05', name: 'Account Aggregator EC', type: 'Fintech · Consent workflow', description: 'Bulk consent upload experience with Django backend validation and Angular route guards.', tags: ['Angular', 'PrimeNG', 'Django'], mark: 'E', tone: 'violet' },
    { number: '06', name: 'Digital Collection Reconciliation', type: 'Payments · Belstar', description: 'Payment reconciliation integrating UPI, QR and BBPS transaction data with banking platforms.', tags: ['Angular', 'PrimeNG', 'POST APIs'], mark: 'D', tone: 'orange' },
    { number: '07', name: 'Personal Portfolio', type: 'Personal · Web experience', description: 'This portfolio: a responsive Angular experience bringing together engineering, design and professional storytelling.', tags: ['Angular', 'TypeScript', 'CSS'], mark: 'S', tone: 'cyan' }
  ];
  readonly skills = [
    { icon: '◈', title: 'Frontend', items: ['Angular 22', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Angular Material', 'PrimeNG'] },
    { icon: '⌘', title: 'Backend', items: ['C#', '.NET 9', 'ASP.NET Core', 'Web API', 'Python', 'Django', 'REST APIs'] },
    { icon: '▤', title: 'Database', items: ['SQL Server 2019', 'MySQL', 'SQL Queries', 'Stored Procedures', 'Data Validation'] },
    { icon: '⌁', title: 'Tools & Craft', items: ['Git', 'GitHub', 'Postman', 'Visual Studio 2022', 'Responsive UI', 'UI/UX'] }
  ];
  readonly workflows = [
    { n: '01', title: 'Understand', desc: 'Explore requirements, business rules and the people behind the workflow.' },
    { n: '02', title: 'Architect', desc: 'Plan components, API contracts, data structures and validation paths.' },
    { n: '03', title: 'Build', desc: 'Create responsive interfaces and integrate reliable backend services.' },
    { n: '04', title: 'Validate', desc: 'Test user journeys, reconcile data and debug edge cases.' },
    { n: '05', title: 'Deliver', desc: 'Refine, document and prepare a maintainable release.' }
  ];

  readonly yearsCount = signal(0);
  readonly companiesCount = signal(0);
  readonly projectsCount = signal(0);
  readonly currentYear = new Date().getFullYear();

  name = '';
  email = '';
  subject = '';
  message = '';
  isSubmitting = false;
  isLightTheme = false;

  private titleTimer?: ReturnType<typeof setInterval>;
  private submitTimer?: ReturnType<typeof setTimeout>;
  private counterTimers: ReturnType<typeof setInterval>[] = [];
  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {
    this.titleTimer = setInterval(() => {
      this.activeTitle.update(value => (value + 1) % this.titles.length);
    }, 2600);

    this.animateCounter(this.yearsCount, 3);
    this.animateCounter(this.companiesCount, 2);
    this.animateCounter(this.projectsCount, 7);

    if (typeof IntersectionObserver !== 'undefined') {
      this.observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            this.observer?.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });

      document.querySelectorAll('.reveal').forEach(element => this.observer?.observe(element));
    } else {
      document.querySelectorAll('.reveal').forEach(element => element.classList.add('revealed'));
    }
  }

  ngOnDestroy(): void {
    if (this.titleTimer) clearInterval(this.titleTimer);
    if (this.submitTimer) clearTimeout(this.submitTimer);
    this.counterTimers.forEach(timer => clearInterval(timer));
    this.observer?.disconnect();
  }

  toggleTheme(): void {
    this.isLightTheme = !this.isLightTheme;
    document.documentElement.setAttribute('data-theme', this.isLightTheme ? 'light' : 'dark');
  }

  private animateCounter(counter: WritableSignal<number>, target: number): void {
    const timer = setInterval(() => {
      if (counter() >= target) {
        clearInterval(timer);
        return;
      }
      counter.update(value => Math.min(target, value + 1));
    }, 115);
    this.counterTimers.push(timer);
  }

  submitContact(): void {
    if (this.isSubmitting || !this.name.trim() || !this.email.trim() || !this.subject.trim() || this.message.trim().length < 10) {
      return;
    }

    const recipient = 'shamramasamy42@gmail.com';
    const body = `Hi Sham,\n\n${this.message.trim()}\n\nRegards,\n${this.name.trim()}\n${this.email.trim()}`;
    const url = `mailto:${recipient}?subject=${encodeURIComponent(this.subject.trim() || 'Portfolio enquiry')}&body=${encodeURIComponent(body)}`;

    this.isSubmitting = true;
    window.location.href = url;

    this.submitTimer = setTimeout(() => {
      this.isSubmitting = false;
    }, 1800);
  }
}
