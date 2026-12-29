import { Routes } from '@angular/router';
import { HeroComponent } from './components/hero/hero.component';

/**
 * One page per menu item. loadComponent downloads a page's code separately,
 * so the first visit only loads the homepage.
 */
export const routes: Routes = [
  { path: '', component: HeroComponent, title: 'Shivani Konde | .NET Full Stack Developer' },
  {
    path: 'about',
    title: 'About | Shivani Konde',
    loadComponent: () => import('./components/about/about.component').then((m) => m.AboutComponent),
  },
  {
    path: 'skills',
    title: 'Skills | Shivani Konde',
    loadComponent: () => import('./components/skills/skills.component').then((m) => m.SkillsComponent),
  },
  {
    path: 'experience',
    title: 'Experience | Shivani Konde',
    loadComponent: () => import('./components/experience/experience.component').then((m) => m.ExperienceComponent),
  },
  {
    path: 'domains',
    title: 'Domains | Shivani Konde',
    loadComponent: () => import('./components/domains/domains.component').then((m) => m.DomainsComponent),
  },
  {
    path: 'contact',
    title: 'Contact | Shivani Konde',
    loadComponent: () => import('./components/contact/contact.component').then((m) => m.ContactComponent),
  },
  { path: '**', redirectTo: '' },
];
