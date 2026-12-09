export type ThemeMode = 'dark' | 'light';

const STORAGE_KEY = 'fixpoint_theme';
const EVENT_NAME = 'fixpoint-theme-change';

export function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  const params = new URLSearchParams(window.location.search);
  const queryTheme = params.get('theme');
  if (queryTheme === 'light' || queryTheme === 'dark') {
    return queryTheme;
  }
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === 'light' ? 'light' : 'dark';
}

export function applyTheme(theme: ThemeMode): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (theme === 'light') {
    root.classList.add('light');
    root.setAttribute('data-theme', 'light');
  } else {
    root.classList.remove('light');
    root.setAttribute('data-theme', 'dark');
  }
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // ignore storage errors
  }
  window.dispatchEvent(new CustomEvent<ThemeMode>(EVENT_NAME, { detail: theme }));
}

export function subscribeTheme(cb: (theme: ThemeMode) => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = (e: Event) => {
    const custom = e as CustomEvent<ThemeMode>;
    if (custom.detail === 'light' || custom.detail === 'dark') {
      cb(custom.detail);
    }
  };
  window.addEventListener(EVENT_NAME, handler);
  return () => window.removeEventListener(EVENT_NAME, handler);
}
