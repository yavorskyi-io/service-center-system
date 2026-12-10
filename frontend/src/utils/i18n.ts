import { useEffect, useState } from 'react';
import type { OrderPriority, OrderStatus } from '../types';
import type { Language } from './translations';

const LANG_KEY = 'fixpoint_lang';
const LANG_EVENT = 'fixpoint-lang-change';

export function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'ua';
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang === 'en' || urlLang === 'ua') {
      localStorage.setItem(LANG_KEY, urlLang);
      return urlLang;
    }
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'ua') return saved;
  } catch {
    // ignore storage errors
  }
  return 'ua';
}

export function applyLanguage(lang: Language): void {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang === 'en' ? 'en' : 'uk';
  }
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // ignore
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent<Language>(LANG_EVENT, { detail: lang }));
  }
}

export function getCurrentLanguage(): Language {
  if (typeof window === 'undefined') return 'ua';
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'ua') return saved;
  } catch {
    // ignore
  }
  return 'ua';
}

export function useLanguage() {
  const [lang, setLangState] = useState<Language>(() => getInitialLanguage());

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'uk';
    const onLangEvent = (e: Event) => {
      const next = (e as CustomEvent<Language>).detail;
      if (next === 'ua' || next === 'en') {
        setLangState(next);
      }
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === LANG_KEY && (e.newValue === 'ua' || e.newValue === 'en')) {
        setLangState(e.newValue);
      }
    };
    window.addEventListener(LANG_EVENT, onLangEvent);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(LANG_EVENT, onLangEvent);
      window.removeEventListener('storage', onStorage);
    };
  }, [lang]);

  const setLang = (next: Language) => {
    setLangState(next);
    applyLanguage(next);
  };

  const toggleLang = () => {
    setLang(lang === 'ua' ? 'en' : 'ua');
  };

  const tr = (ua: string, en: string) => (lang === 'en' ? en : ua);

  return { lang, setLang, toggleLang, isEn: lang === 'en', tr };
}

export function getStatusLabel(status: OrderStatus | string, lang: Language): string {
  const map: Record<string, [string, string]> = {
    NEW: ['Нове', 'New'],
    IN_DIAGNOSTICS: ['Діагностика', 'Diagnostics'],
    PENDING_APPROVAL: ['Очікує згоди', 'Pending Approval'],
    IN_PROGRESS: ['В роботі', 'In Progress'],
    READY_FOR_PICKUP: ['Готово до видачі', 'Ready for Pickup'],
    COMPLETED: ['Видано', 'Completed'],
    CANCELED: ['Скасовано', 'Canceled'],
  };
  const pair = map[status];
  if (!pair) return status;
  return lang === 'en' ? pair[1] : pair[0];
}

export function getPriorityLabel(priority: OrderPriority | string, lang: Language): string {
  const map: Record<string, [string, string]> = {
    LOW: ['Низький', 'Low'],
    MEDIUM: ['Звичайний', 'Medium'],
    HIGH: ['Високий', 'High'],
    URGENT: ['Терміново', 'Urgent'],
  };
  const pair = map[priority];
  if (!pair) return priority;
  return lang === 'en' ? pair[1] : pair[0];
}

export function getRoleLabel(role: string | undefined, lang: Language): string {
  const map: Record<string, [string, string]> = {
    ROLE_ADMIN: ['Адміністратор', 'Administrator'],
    ROLE_MANAGER: ['Менеджер', 'Manager'],
    ROLE_TECHNICIAN: ['Інженер', 'Technician'],
    ROLE_USER: ['Клієнт', 'Client'],
    ROLE_CLIENT: ['Клієнт', 'Client'],
  };
  const pair = role ? map[role] : undefined;
  if (!pair) return role || (lang === 'en' ? 'Client' : 'Клієнт');
  return lang === 'en' ? pair[1] : pair[0];
}
