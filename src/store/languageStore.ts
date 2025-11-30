import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Language } from '@/types';

interface LanguageState {
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: 'bn',
      setLanguage: (lang) => {
        set({ language: lang });
        // Update i18n language
        import('@/i18n/config').then((module) => {
          module.default.changeLanguage(lang);
        });
      },
    }),
    {
      name: 'language-storage',
    }
  )
);

