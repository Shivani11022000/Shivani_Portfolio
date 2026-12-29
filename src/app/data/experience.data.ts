import { Experience } from '../models/portfolio.models';

/** Latest role first. Never add client or internal project names here: this file is public. */
export const EXPERIENCES: Experience[] = [
  {
    company: 'L&T Technology Services (LTTS)',
    role: 'Software Developer',
    location: 'Pune, India',
    start: { label: 'November 2024', iso: '2024-11' },
    end: null,
    summary:
      'Developing and enhancing enterprise applications with Angular, ASP.NET Core Web API, and SQL Server, ' +
      'including application workflows, security, file management, and engineering document processing.',
    technologies: [
      'C#', '.NET 8', 'ASP.NET Core Web API', 'Angular 18', 'TypeScript', 'Entity Framework Core', 'SQL Server',
      'MediatR', 'CQRS', 'LINQ', 'FluentValidation', 'AutoMapper', 'JWT', 'Python', 'PowerShell',
    ],
    responsibilities: [
      {
        title: 'Full stack development',
        items: [
          'Developed and enhanced enterprise applications using Angular, ASP.NET Core Web API, and SQL Server.',
          'Implemented business requirements through backend APIs and frontend application functionality.',
          'Developed RESTful API endpoints using C#, Entity Framework Core, MediatR/CQRS, FluentValidation, and AutoMapper.',
          'Worked on API integration, request validation, error handling, and database operations.',
        ],
      },
      {
        title: 'Application workflows',
        items: [
          'Implemented role-based task allocation.',
          'Developed review workflows and status tracking.',
          'Worked on application dashboards and execution status transitions.',
          'Supported role and module privileges.',
        ],
      },
      {
        title: 'Authentication and security',
        items: [
          'Implemented JWT authentication.',
          'Worked on session-token validation.',
          'Implemented role-based authorization.',
          'Worked on secure password hashing.',
          'Added Angular HTTP interception and global error handling.',
        ],
      },
      {
        title: 'File management',
        items: [
          'Developed file upload and download.',
          'Implemented file creation, renaming, deletion, and paste operations.',
          'Worked on server-side file management.',
        ],
      },
      {
        title: 'Data validation',
        items: [
          'Enhanced backend validation workflows.',
          'Implemented API changes based on evolving business requirements.',
          'Worked on validation outputs, processing status updates, and error handling.',
          'Integrated validation results into Angular screens.',
        ],
      },
      {
        title: 'Engineering document processing',
        items: [
          'Worked on APIs supporting engineering document processing.',
          'Supported document assessment, OCR, classification, metadata extraction, and quality-check workflows.',
          'Worked on structured document metadata.',
          'Supported document and equipment cross-reference outputs.',
          'Worked on Excel comparison, data validation, and reporting.',
        ],
      },
      {
        title: 'Debugging and automation',
        items: [
          'Investigated issues involving Python extraction scripts, PowerShell workflows, .NET APIs, and SQL Server.',
          'Analyzed metadata mismatches, document-number discrepancies, and data-processing errors.',
          'Used SQL queries for data verification.',
          'Supported troubleshooting and requirement-based application fixes.',
        ],
      },
    ],
  },
  {
    company: 'Inductotherm Group Pune Pvt. Ltd.',
    role: 'Software Trainee Developer',
    location: 'Pune, India',
    start: { label: 'October 2023', iso: '2023-10' },
    end: { label: 'May 2024', iso: '2024-05' },
    summary:
      'Worked on enterprise application features, including employee form generation and management, ' +
      'with Angular, backend APIs, and SQL Server.',
    technologies: ['Angular 15', 'TypeScript', 'ASP.NET Core Web API', 'C#', 'SQL Server', 'Azure Active Directory'],
    responsibilities: [
      {
        items: [
          'Developed and enhanced enterprise application functionality.',
          'Worked on employee form generation and management features.',
          'Integrated Angular frontend components with backend APIs.',
          'Developed and modified SQL queries.',
          'Worked on Azure Active Directory authentication integration.',
          'Supported application debugging, testing, and maintenance.',
        ],
      },
    ],
  },
  {
    company: 'Wipro Limited',
    role: 'Project Engineer',
    location: 'Bengaluru, India',
    start: { label: 'February 2023', iso: '2023-02' },
    end: { label: 'October 2023', iso: '2023-10' },
    summary:
      'Supported the development and enhancement of enterprise web applications, ' +
      'from Angular frontends to .NET Core Web API and ASP.NET MVC backends.',
    technologies: ['Angular 15', '.NET Core Web API', 'ASP.NET MVC', 'Entity Framework', 'SQL Server', 'JIRA'],
    responsibilities: [
      {
        items: [
          'Supported enterprise web application development and enhancement.',
          'Investigated application issues and improved existing functionality.',
          'Worked on Angular frontend and REST API integration.',
          'Supported backend functionality using .NET Core Web API and ASP.NET MVC.',
          'Worked with Entity Framework and SQL Server.',
          'Collaborated on API integration and data exchange.',
          'Used JIRA for issue tracking.',
        ],
      },
    ],
  },
];
