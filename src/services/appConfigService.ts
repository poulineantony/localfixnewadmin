import { DynamicPlatformConfig } from '../types/platform';

const STORAGE_KEY = 'localfixnew.customerExperienceDraft';

const defaultConfig: DynamicPlatformConfig = {
  appKey: 'customer',
  themeVariant: 'fe',
  updatedAt: new Date().toISOString(),
  sections: [
    {
      id: 'welcome-banner',
      type: 'banner',
      enabled: true,
      displayOrder: 1,
      audience: ['customer'],
      content: {
        title: {
          en: 'Welcome to Agensis',
          hi: 'Agensis में आपका स्वागत है',
          fr: 'Bienvenue sur Agensis',
          ar: 'مرحبًا بك في Agensis',
        },
        subtitle: {
          en: 'One mobile app, backend-driven content, country-aware configuration.',
          hi: 'एक मोबाइल ऐप, बैकएंड नियंत्रित सामग्री और देश आधारित कॉन्फ़िगरेशन।',
          fr: 'Une application mobile, un contenu piloté par le backend et une configuration par pays.',
          ar: 'تطبيق جوال واحد مع محتوى مدفوع من الخلفية وإعدادات حسب الدولة.',
        },
        ctaLabel: {
          en: 'Explore services',
          hi: 'सेवाएं देखें',
          fr: 'Explorer les services',
          ar: 'استكشف الخدمات',
        },
      },
    },
    {
      id: 'category-grid',
      type: 'category_grid',
      enabled: true,
      displayOrder: 2,
      audience: ['customer'],
      content: {
        title: {
          en: 'Services available in your zone',
          hi: 'आपके ज़ोन में उपलब्ध सेवाएं',
          fr: 'Services disponibles dans votre zone',
          ar: 'الخدمات المتاحة في منطقتك',
        },
      },
    },
    {
      id: 'quick-actions',
      type: 'quick_actions',
      enabled: true,
      displayOrder: 3,
      audience: ['customer', 'provider_admin', 'provider_manager', 'provider_staff'],
      content: {
        items: [
          {
            id: 'book-service',
            title: { en: 'Book service', hi: 'सेवा बुक करें', fr: 'Réserver un service', ar: 'احجز خدمة' },
          },
        ],
      },
    },
  ],
};

export const loadCustomerExperience = (): DynamicPlatformConfig => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as DynamicPlatformConfig) : defaultConfig;
  } catch (error) {
    return defaultConfig;
  }
};

export const saveCustomerExperience = async (config: DynamicPlatformConfig): Promise<DynamicPlatformConfig> => {
  const nextConfig = {
    ...config,
    updatedAt: new Date().toISOString(),
  };

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextConfig));
  return nextConfig;
};

