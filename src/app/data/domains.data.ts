import { Domain } from '../models/portfolio.models';

/** Describe domains in general terms only: no client names, project names, or real documents. */
export const DOMAINS: Domain[] = [
  {
    title: 'Enterprise Application Development',
    icon: 'briefcase',
    description: 'Building and enhancing business applications, from workflow rules to the database.',
    topics: [
      'Business workflow implementation', 'Role-based applications', 'API integration', 'Database operations',
      'Application modernization',
    ],
    technologies: ['ASP.NET Core Web API', 'Angular', 'Entity Framework Core', 'SQL Server'],
  },
  {
    title: 'Plant Engineering',
    icon: 'plant',
    description: 'Working with the documents and equipment information that describe industrial plants.',
    topics: [
      'Engineering document workflows', 'P&ID documentation', 'Engineering drawings',
      'Equipment-related information', 'Technical document metadata',
    ],
    technologies: ['ASP.NET Core Web API', 'SQL Server', 'Python'],
  },
  {
    title: 'Engineering Document Digitalization',
    icon: 'document',
    description: 'Supporting workflows that turn engineering documents into structured, validated data.',
    topics: [
      'PDF processing', 'OCR workflows', 'Document classification', 'Metadata extraction', 'Revision tracking',
      'Document validation', 'Quality checks',
    ],
    documentTypes: [
      'Piping and Instrumentation Diagrams', 'Engineering drawings', 'Equipment datasheets',
      'Technical specifications', 'Supplier documents', 'Contractor documents', 'Revision metadata',
    ],
    technologies: ['Python', 'PowerShell', 'ASP.NET Core Web API', 'SQL Server'],
  },
  {
    title: 'Industrial Automation',
    icon: 'bolt',
    description: 'Scripting repetitive file and data work so that it runs reliably.',
    topics: [
      'Python scripting', 'PowerShell automation', 'File processing', 'Data extraction workflows',
      'API orchestration',
    ],
    technologies: ['Python', 'PowerShell', 'REST APIs'],
  },
  {
    title: 'Engineering Data R&D',
    icon: 'graph',
    description: 'Exploring how structured engineering data can be parsed, transformed, and visualized.',
    topics: ['Python XML parsing', 'JSON and CSV transformation', 'Engineering data visualization'],
    technologies: ['DEXPI XML', 'Proteus XML', 'Python', 'SQLite', 'Neo4j'],
  },
  {
    title: 'Digital Manufacturing Concepts',
    icon: 'compass',
    description: 'Studied at a conceptual level, without hands-on implementation of a manufacturing execution system.',
    note: 'Conceptual exposure',
    topics: [
      'Manufacturing execution system concepts', 'Industrial digitalization', 'Technical documentation study',
    ],
    technologies: [],
  },
];
