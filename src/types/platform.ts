export type SupportedLanguage = 'en' | 'hi' | 'fr' | 'ar';

export interface AdminModuleCard {
  key: string;
  title: string;
  summary: string;
}

export interface DynamicPlatformConfig {
  appKey: 'customer';
  themeVariant: 'fe' | 'provider' | 'dark';
  updatedAt?: string;
  sections: Array<{
    id: string;
    type: string;
    enabled: boolean;
    displayOrder: number;
    audience?: string[];
    content: Record<string, unknown>;
  }>;
}

export const supportedLanguages: SupportedLanguage[] = ['en', 'hi', 'fr', 'ar'];

export const backendBlueprint = {
  databaseName: 'localfixnew_db',
  controllerPrefix: '/new',
  bootstrapRoute: '/new/app/bootstrap',
  translationsRoute: '/new/translations',
  contentRoute: '/new/content',
  legalRoute: '/new/legal-documents',
};

