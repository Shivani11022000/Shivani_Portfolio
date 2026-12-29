import { AboutContent } from '../models/portfolio.models';

export const ABOUT: AboutContent = {
  paragraphs: [
    'I am a software developer with 3+ years of experience in developing, enhancing, integrating, and ' +
      'maintaining enterprise applications using C#, ASP.NET Core Web API, Angular, and Microsoft SQL Server.',
    'My work covers RESTful API development, frontend-backend integration, database operations, ' +
      'authentication, authorization, workflow implementation, application debugging, and business ' +
      'requirement analysis. My hands-on experience includes Entity Framework Core, MediatR/CQRS, LINQ, ' +
      'FluentValidation, AutoMapper, JWT authentication, and Angular UI development.',
    'I also have exposure to Python automation, PowerShell scripting, engineering document processing, ' +
      'OCR workflows, AI-assisted metadata extraction, and application testing.',
  ],
  highlights: [
    {
      icon: 'briefcase',
      title: 'Experience',
      text: '3+ years across L&T Technology Services, Inductotherm Group Pune, and Wipro.',
    },
    {
      icon: 'layers',
      title: 'Full-stack specialization',
      text: 'Angular frontends, ASP.NET Core Web APIs, and SQL Server databases.',
    },
    {
      icon: 'document',
      title: 'Engineering-domain exposure',
      text: 'Plant engineering document digitalization and engineering data processing.',
    },
    {
      icon: 'compass',
      title: 'Technical interests',
      text: 'Building scalable, secure, maintainable, and user-friendly applications.',
    },
  ],
};
