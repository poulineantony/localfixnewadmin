import { AdminModuleCard } from '../../types/platform';

export const moduleCatalog: AdminModuleCard[] = [
  { key: 'dashboard', title: 'Dashboard', summary: 'Operational overview for Agensis, countries, zones, and providers.' },
  { key: 'tenants', title: 'Tenant Management', summary: 'Manage the Agensis parent tenant and future tenant extensions.' },
  { key: 'countries', title: 'Country Management', summary: 'Default language, supported languages, payments, and legal mapping by country.' },
  { key: 'zones', title: 'Zone Management', summary: 'Zone-level overrides for content, operations, payment methods, and legal behavior.' },
  { key: 'providers', title: 'Provider Management', summary: 'Provider hierarchy, provider admins, managers, staff, and per-provider overrides.' },
  { key: 'users', title: 'User Management', summary: 'Customers, provider users, support admins, and role assignments.' },
  { key: 'languages', title: 'Language Management', summary: 'Enable languages, keep English fallback, and control allowed languages by market.' },
  { key: 'translations', title: 'Translation Management', summary: 'Manage translation keys, values, missing coverage, import/export, and preview.' },
  { key: 'content', title: 'Dynamic Content', summary: 'Server-driven sections, banners, CTA cards, and campaign content with multilingual values.' },
  { key: 'legal', title: 'Legal Documents', summary: 'Versioned legal documents by language, country, and effective date.' },
  { key: 'payments', title: 'Payment Methods', summary: 'Control payment method availability by country, zone, and provider.' },
  { key: 'features', title: 'Feature Flags', summary: 'Backend-driven feature toggles for app flows and backoffice visibility.' },
  { key: 'audit', title: 'Audit Logs', summary: 'Track configuration changes, translation edits, and permissions activity.' },
  { key: 'ai-monitor', title: 'AI/MCP Monitor', summary: 'Monitor backend-only AI actions and MCP workflow activity with approval context.' },
];

