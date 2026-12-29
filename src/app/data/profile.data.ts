import { Profile } from '../models/portfolio.models';

export const PROFILE: Profile = {
  fullName: 'Shivani Sanjay Konde',
  displayName: 'Shivani Konde',
  initials: 'SK',
  role: '.NET Full Stack Developer',
  location: 'Pune, Maharashtra, India',
  shortIntro:
    'Building enterprise applications using ASP.NET Core, Angular, and SQL Server, ' +
    'with additional experience in automation and engineering document digitalization.',
  stackLayers: [
    { icon: 'layout', name: 'Angular', detail: 'TypeScript user interfaces', linkToNext: 'REST + JWT' },
    { icon: 'server', name: 'ASP.NET Core Web API', detail: 'C#, MediatR, CQRS', linkToNext: 'EF Core + LINQ' },
    { icon: 'database', name: 'SQL Server', detail: 'T-SQL and data validation' },
  ],
};
