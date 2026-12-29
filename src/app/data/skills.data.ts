import { PrimarySkill, SkillGroup } from '../models/portfolio.models';

/** Shown first: as badges in the hero and highlighted in the Skills section. */
export const PRIMARY_SKILLS: PrimarySkill[] = [
  { name: 'C#', icon: 'code' },
  { name: 'ASP.NET Core Web API', icon: 'server' },
  { name: 'Angular', icon: 'layout' },
  { name: 'SQL Server', icon: 'database' },
  { name: 'Entity Framework Core', icon: 'layers' },
  { name: 'REST APIs', icon: 'link' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Programming Languages',
    icon: 'code',
    skills: ['C#', 'SQL', 'TypeScript', 'JavaScript', 'Python (Basic)'],
  },
  {
    title: 'Backend',
    icon: 'server',
    skills: [
      '.NET 8', 'ASP.NET Core Web API', 'REST APIs', 'ASP.NET MVC', 'Entity Framework Core', 'MediatR',
      'CQRS', 'LINQ', 'FluentValidation', 'AutoMapper', 'ADO.NET',
    ],
  },
  {
    title: 'Frontend',
    icon: 'layout',
    skills: [
      'Angular 18', 'Angular 15', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'Angular Material',
    ],
  },
  {
    title: 'Database',
    icon: 'database',
    skills: ['Microsoft SQL Server', 'T-SQL', 'SQL Server Management Studio'],
  },
  {
    title: 'Security',
    icon: 'shield',
    skills: [
      'JWT Authentication', 'Role-Based Authorization', 'Azure Active Directory Integration',
      'Session Validation', 'Secure Password Hashing',
    ],
  },
  {
    title: 'Automation',
    icon: 'bolt',
    skills: ['Python', 'PowerShell', 'PDF Processing', 'OCR Workflows', 'File Processing', 'JSON', 'XML', 'CSV'],
  },
  {
    title: 'Testing',
    icon: 'check',
    skills: [
      'Functional Testing', 'API Testing', 'Test Case Execution', 'Defect Investigation', 'Data Validation',
      'Application Debugging', 'Root Cause Analysis',
    ],
  },
  {
    title: 'Development Tools',
    icon: 'terminal',
    skills: ['Visual Studio', 'Visual Studio Code', 'Git', 'GitHub', 'JIRA', 'Claude', 'GitHub Copilot'],
  },
];

/** Kept apart from the main groups so exposure is not mistaken for core skills. */
export const ADDITIONAL_EXPOSURE: SkillGroup = {
  title: 'Additional Exposure',
  icon: 'compass',
  skills: [
    'Azure OpenAI Integration', 'Neo4j', 'Cypher', 'DEXPI', 'Proteus XML', 'Engineering Data Visualization',
  ],
};
