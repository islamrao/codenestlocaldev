import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import enTranslation from './locales/en.json';
import esTranslation from './locales/es.json';
import urTranslation from './locales/ur.json';
import arTranslation from './locales/ar.json';
import hiTranslation from './locales/hi.json';

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources: {
            en: { translation: enTranslation },
            es: { translation: esTranslation },
            ur: { translation: urTranslation },
            ar: { translation: arTranslation },
            hi: { translation: hiTranslation },

        },
        lng: "en",
        fallbackLng: "en",
        interpolation: {
            escapeValue: false,
        }
    });

export default i18n;
