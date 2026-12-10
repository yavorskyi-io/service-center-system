import { getCurrentLanguage } from './i18n';
import type { Language } from './translations';

export interface EventLabelStyle {
  label: string;
  tone: 'emerald' | 'rose' | 'amber' | 'purple' | 'sky' | 'slate';
}

export function describeSecurityEvent(status: string, lang?: Language): EventLabelStyle {
  const isEn = (lang ?? getCurrentLanguage()) === 'en';
  const t = (ua: string, en: string) => (isEn ? en : ua);

  switch (status) {
    case 'SUCCESS':
      return { label: t('Успішний вхід', 'Successful login'), tone: 'emerald' };
    case 'SUCCESS_2FA':
      return { label: t('Успішний вхід із 2FA', 'Successful login with 2FA'), tone: 'emerald' };
    case 'OAUTH_LOGIN':
      return { label: t('Вхід через Google', 'Google sign-in'), tone: 'emerald' };
    case 'OAUTH_REGISTER':
      return { label: t('Реєстрація через Google', 'Google sign-up'), tone: 'emerald' };
    case 'REGISTERED':
      return { label: t('Реєстрація акаунта', 'Account registered'), tone: 'sky' };
    case 'ACTIVATED':
      return { label: t('Активація email', 'Email activated'), tone: 'emerald' };
    case 'LOGOUT':
      return { label: t('Вихід із системи', 'Signed out'), tone: 'slate' };
    case 'TWO_FACTOR_REQUIRED':
      return { label: t('Очікування 2FA', '2FA required'), tone: 'amber' };
    case '2FA_QR_GENERATED':
      return { label: t('Генерація QR-коду 2FA', '2FA QR code generated'), tone: 'sky' };
    case '2FA_ENABLED':
    case '2FA_TOGGLED':
      return { label: t('2FA увімкнено', '2FA enabled'), tone: 'emerald' };
    case '2FA_DISABLED':
      return { label: t('2FA вимкнено', '2FA disabled'), tone: 'amber' };
    case 'GOOGLE_LINKED':
      return { label: t('Google-акаунт підключено', 'Google account linked'), tone: 'emerald' };
    case 'GOOGLE_UNLINKED':
      return { label: t("Google-акаунт від'єднано", 'Google account unlinked'), tone: 'amber' };
    case 'GOOGLE_LINK_REQUIRED':
      return { label: t('Потрібна прив’язка Google', 'Google link required'), tone: 'amber' };
    case 'SESSIONS_TERMINATED':
    case 'SESSION_TERMINATED':
      return { label: t('Завершено активні сеанси', 'Active sessions terminated'), tone: 'sky' };
    case 'SESSION_TERMINATE_DENIED':
      return { label: t('Відмова завершення сеансів', 'Session termination denied'), tone: 'rose' };
    case 'USERNAME_CHANGED':
      return { label: t('Змінено логін входу', 'Username changed'), tone: 'sky' };
    case 'PROFILE_UPDATED':
      return { label: t('Оновлено профіль', 'Profile updated'), tone: 'slate' };
    case 'PROFILE_UPDATE_DENIED':
      return { label: t('Відхилено зміну логіна', 'Username change denied'), tone: 'rose' };
    case 'PASSWORD_RESET_REQUESTED':
      return { label: t('Запит на відновлення пароля', 'Password reset requested'), tone: 'amber' };
    case 'PASSWORD_RESET_2FA_REQUIRED':
      return { label: t('Відновлення: потрібен 2FA', 'Reset: 2FA required'), tone: 'amber' };
    case 'PASSWORD_RESET_SUCCESS':
      return { label: t('Пароль змінено за токеном', 'Password reset completed'), tone: 'emerald' };
    case 'SUPPORT_TICKET_CREATED':
      return { label: t('Звернення в підтримку', 'Support ticket created'), tone: 'sky' };
    case 'SUPPORT_TICKET_UPDATED':
      return { label: t('Оновлено звернення', 'Support ticket updated'), tone: 'sky' };
    case 'SUPPORT_REPLY_SENT':
      return { label: t('Відповідь підтримки на Email', 'Support reply emailed'), tone: 'emerald' };
    case 'ACTIVATION_REQUIRED':
      return { label: t('Вхід до активації email', 'Login before email activation'), tone: 'amber' };
    case 'FAILED_CAPTCHA':
      return { label: t('CAPTCHA відхилено', 'CAPTCHA rejected'), tone: 'rose' };
    case 'FAILED_BAD_PASSWORD':
    case 'FAILED_BAD_USERNAME':
      return { label: t('Невдала спроба входу', 'Failed login attempt'), tone: 'rose' };
    case 'FAILED_BAD_2FA':
      return { label: t('Невірний код 2FA', 'Invalid 2FA code'), tone: 'rose' };
    case 'ACCOUNT_LOCKED':
    case 'OAUTH_BLOCKED':
      return { label: t('Вхід заблоковано (Brute Force)', 'Login locked (Brute Force)'), tone: 'purple' };
    case 'BLOCKED_BY_ADMIN':
      return { label: t('Заблоковано адміністратором', 'Blocked by administrator'), tone: 'purple' };
    case 'UNBLOCKED_BY_ADMIN':
      return { label: t('Розблоковано адміністратором', 'Unblocked by administrator'), tone: 'emerald' };
    case 'USER_DELETED_BY_ADMIN':
      return { label: t('Акаунт видалено адміном', 'Account deleted by admin'), tone: 'rose' };
    default:
      return { label: status, tone: 'slate' };
  }
}

export function getToneBadgeClasses(tone: EventLabelStyle['tone']): string {
  switch (tone) {
    case 'emerald':
      return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
    case 'rose':
      return 'bg-rose-500/15 text-rose-300 border-rose-500/30';
    case 'amber':
      return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
    case 'purple':
      return 'bg-purple-500/15 text-purple-300 border-purple-500/30';
    case 'sky':
      return 'bg-sky-500/15 text-sky-300 border-sky-500/30';
    default:
      return 'bg-slate-800 text-slate-300 border-slate-700';
  }
}

export function formatUtcTimestamp(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) {
    return iso.replace('T', ' ').substring(0, 19);
  }
  return d.toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
}
