import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, RefreshCw, AlertCircle, Keyboard } from 'lucide-react';
import type { CaptchaData } from '../types';
import { subscribeTheme } from '../utils/theme';
import { useLanguage } from '../utils/i18n';

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement | string,
        params: {
          sitekey: string;
          theme?: 'dark' | 'light' | 'auto';
          size?: 'normal' | 'compact' | 'flexible';
          language?: string;
          retry?: 'auto' | 'never';
          'retry-interval'?: number;
          'refresh-expired'?: 'auto' | 'manual' | 'never';
          callback?: (token: string) => void;
          'error-callback'?: (code: string) => void;
          'expired-callback'?: () => void;
          'timeout-callback'?: () => void;
        }
      ) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
    onloadTurnstileCallback?: () => void;
  }
}

interface TurnstileWidgetProps {
  onVerify: (token: string) => void;
  onExpire?: () => void;
  siteKey?: string;
  theme?: 'dark' | 'light' | 'auto';
  className?: string;
  resetKey?: number;
  fallbackCaptcha?: CaptchaData | null;
  fallbackAnswer?: string;
  onFallbackAnswerChange?: (value: string) => void;
  onReloadFallback?: () => void;
}

export const TurnstileWidget: React.FC<TurnstileWidgetProps> = ({
  onVerify,
  onExpire,
  siteKey = import.meta.env.VITE_CLOUDFLARE_TURNSTILE_SITE_KEY || '3x00000000000000000000FF',
  theme,
  className = '',
  resetKey = 0,
  fallbackCaptcha,
  fallbackAnswer = '',
  onFallbackAnswerChange,
  onReloadFallback
}) => {
  const { lang, tr } = useLanguage();
  const [appTheme, setAppTheme] = useState<'dark' | 'light'>(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('light') ? 'light' : 'dark'
  );
  useEffect(() => subscribeTheme(setAppTheme), []);
  const resolvedTheme = theme || appTheme;
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const onVerifyRef = useRef(onVerify);
  const onExpireRef = useRef(onExpire);

  onVerifyRef.current = onVerify;
  onExpireRef.current = onExpire;

  const [loadError, setLoadError] = useState(false);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [isVerified, setIsVerified] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [showManualFallback, setShowManualFallback] = useState(false);
  const [slowVerifyHint, setSlowVerifyHint] = useState(false);
  const [internalRetry, setInternalRetry] = useState(0);

  const isTestKey = siteKey === '3x00000000000000000000FF' || siteKey === '1x00000000000000000000AA';
  const hasFallbackSvg = Boolean(fallbackCaptcha?.svg && onFallbackAnswerChange);

  useEffect(() => {
    if (showManualFallback) return;

    let isMounted = true;
    let pollInterval: ReturnType<typeof setInterval> | null = null;
    let pollTimeout: ReturnType<typeof setTimeout> | null = null;
    let slowTimer: ReturnType<typeof setTimeout> | null = null;

    setLoadError(false);
    setErrorCode(null);
    setIsVerified(false);
    setSlowVerifyHint(false);

    const renderWidget = () => {
      if (!isMounted || !containerRef.current || !window.turnstile) return;

      try {
        if (widgetIdRef.current) {
          try {
            window.turnstile.remove(widgetIdRef.current);
          } catch {}
          widgetIdRef.current = null;
        }

        // Clear leftover DOM nodes before rendering
        containerRef.current.innerHTML = '';

        // Pick compact (150x140) if container is narrower than normal's 300px so iframe is NEVER clipped on mobile
        const availableWidth = (wrapperRef.current?.clientWidth ?? window.innerWidth) - 16;
        const widgetSize: 'normal' | 'compact' = availableWidth < 304 ? 'compact' : 'normal';

        setIsVerifying(true);
        slowTimer = setTimeout(() => {
          if (isMounted) setSlowVerifyHint(true);
        }, 5000);

        const id = window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          theme: resolvedTheme,
          size: widgetSize,
          language: lang === 'en' ? 'en' : 'uk',
          retry: 'auto',
          'retry-interval': 2000,
          'refresh-expired': 'auto',
          callback: (token: string) => {
            if (!isMounted) return;
            if (slowTimer) clearTimeout(slowTimer);
            setIsVerifying(false);
            setIsVerified(true);
            setLoadError(false);
            setErrorCode(null);
            setSlowVerifyHint(false);
            onVerifyRef.current(token);
          },
          'error-callback': (code: string) => {
            if (!isMounted) return;
            if (slowTimer) clearTimeout(slowTimer);
            setIsVerifying(false);
            setIsVerified(false);
            setLoadError(true);
            setErrorCode(code || null);
            onExpireRef.current?.();
          },
          'expired-callback': () => {
            if (!isMounted) return;
            setIsVerified(false);
            onExpireRef.current?.();
          },
          'timeout-callback': () => {
            if (!isMounted) return;
            setIsVerifying(false);
            setIsVerified(false);
            setSlowVerifyHint(true);
            onExpireRef.current?.();
          }
        });
        widgetIdRef.current = id;
      } catch {
        if (isMounted) {
          setIsVerifying(false);
          setLoadError(true);
        }
      }
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      // Reuse existing script from index.html (never inject a duplicate api.js script)
      let script = document.querySelector(
        'script[src*="challenges.cloudflare.com/turnstile"]'
      ) as HTMLScriptElement | null;

      if (!script) {
        script = document.createElement('script');
        script.id = 'cf-turnstile-script';
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        script.async = true;
        script.defer = true;
        script.onerror = () => {
          if (isMounted) {
            setIsVerifying(false);
            setLoadError(true);
          }
        };
        document.head.appendChild(script);
      }

      setIsVerifying(true);
      pollInterval = setInterval(() => {
        if (window.turnstile) {
          if (pollInterval) clearInterval(pollInterval);
          if (pollTimeout) clearTimeout(pollTimeout);
          if (isMounted) renderWidget();
        }
      }, 120);

      pollTimeout = setTimeout(() => {
        if (pollInterval) clearInterval(pollInterval);
        if (isMounted && !window.turnstile) {
          setIsVerifying(false);
          setLoadError(true);
        }
      }, 10000);
    }

    return () => {
      isMounted = false;
      if (pollInterval) clearInterval(pollInterval);
      if (pollTimeout) clearTimeout(pollTimeout);
      if (slowTimer) clearTimeout(slowTimer);
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {}
        widgetIdRef.current = null;
      }
    };
  }, [siteKey, resolvedTheme, lang, resetKey, internalRetry, showManualFallback]);

  const handleSimulatePass = () => {
    const dummyToken = '3x00000000000000000000FF';
    setIsVerified(true);
    setLoadError(false);
    onVerifyRef.current(dummyToken);
  };

  const handleRetryTurnstile = () => {
    setShowManualFallback(false);
    setLoadError(false);
    setErrorCode(null);
    setIsVerified(false);
    onExpireRef.current?.();
    setInternalRetry((n) => n + 1);
  };

  const handleSwitchToManual = () => {
    onExpireRef.current?.();
    setIsVerified(false);
    setShowManualFallback(true);
    if (!fallbackCaptcha?.svg) {
      onReloadFallback?.();
    }
  };

  const showSvgFallbackUI = hasFallbackSvg && (showManualFallback || loadError);

  return (
    <div
      ref={wrapperRef}
      className={`flex flex-col items-center justify-center p-2 rounded-xl bg-slate-900/80 border border-slate-800 ${className}`}
    >
      <div className="flex items-center justify-between w-full mb-1.5 px-1 gap-2">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-300">
          <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span>{showSvgFallbackUI ? tr('Захист від ботів (код)', 'Bot protection (code)') : 'Cloudflare Turnstile'}</span>
        </div>
        {isVerified ? (
          <span className="text-[10px] text-emerald-400 font-mono">{tr('✓ Підтверджено', '✓ Verified')}</span>
        ) : showSvgFallbackUI ? (
          <button
            type="button"
            onClick={handleRetryTurnstile}
            className="text-[10px] text-cyan-400 hover:text-cyan-300 font-mono flex items-center gap-1 transition"
          >
            <RefreshCw className="w-2.5 h-2.5" />
            <span>Turnstile</span>
          </button>
        ) : isVerifying ? (
          <span className="text-[10px] text-cyan-400 font-mono animate-pulse">{tr('Перевірка...', 'Verifying...')}</span>
        ) : (
          <span className="text-[10px] text-slate-500 font-mono">Smart Verification</span>
        )}
      </div>

      {!showManualFallback && (
        <div
          ref={containerRef}
          className={`w-full min-h-[65px] flex items-center justify-center rounded-lg ${isTestKey ? 'h-[65px] max-h-[65px] overflow-hidden items-start' : ''}`}
        />
      )}

      {!isVerified && !loadError && !showManualFallback && slowVerifyHint && hasFallbackSvg && (
        <div className="mt-1.5 flex items-center justify-between w-full px-1 text-[11px] text-slate-400 gap-2">
          <button
            type="button"
            onClick={handleRetryTurnstile}
            className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 transition"
          >
            <RefreshCw className="w-3 h-3" />
            <span>{tr('Оновити віджет', 'Refresh widget')}</span>
          </button>
          <button
            type="button"
            onClick={handleSwitchToManual}
            className="inline-flex items-center gap-1 text-slate-300 hover:text-white underline transition"
          >
            <Keyboard className="w-3 h-3" />
            <span>{tr('Ввести код вручну', 'Enter code manually')}</span>
          </button>
        </div>
      )}

      {loadError && !showSvgFallbackUI && (
        <div className="mt-2 text-center text-xs space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-amber-400 text-[11px]">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>
              {tr('Не вдалося пройти перевірку Cloudflare', 'Cloudflare verification failed')}{errorCode ? ` (${errorCode})` : ''}
            </span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={handleRetryTurnstile}
              className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition inline-flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" />
              <span>{tr('Спробувати ще раз', 'Try again')}</span>
            </button>
            {isTestKey && (
              <button
                type="button"
                onClick={handleSimulatePass}
                className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/30 transition inline-flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" />
                <span>{tr('Тестовий токен', 'Test token')}</span>
              </button>
            )}
          </div>
        </div>
      )}

      {showSvgFallbackUI && fallbackCaptcha && onFallbackAnswerChange && (
        <div className="w-full mt-2 pt-2 border-t border-slate-800 space-y-2">
          {loadError && (
            <div className="flex items-center gap-1.5 text-[11px] text-amber-300/90 px-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>
                {tr('Віджет Cloudflare недоступний', 'Cloudflare widget unavailable')}{errorCode ? ` (${errorCode})` : ''}{tr(' — введіть код із картинки:', ' — enter the code from the image:')}
              </span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <div
              className="rounded-lg overflow-hidden border border-slate-700 bg-[#0B0F19] shrink-0"
              dangerouslySetInnerHTML={{ __html: fallbackCaptcha.svg }}
            />
            <button
              type="button"
              onClick={() => onReloadFallback?.()}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition shrink-0"
              title={tr('Оновити код', 'Refresh code')}
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <input
              type="text"
              value={fallbackAnswer}
              onChange={(e) => onFallbackAnswerChange(e.target.value.toUpperCase())}
              placeholder={tr('КОД', 'CODE')}
              maxLength={8}
              autoComplete="off"
              autoCapitalize="characters"
              className="w-full min-w-0 px-2.5 py-2 bg-[#0B0F19] border border-slate-700 rounded-lg text-xs font-mono tracking-widest text-white uppercase placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition"
            />
          </div>
        </div>
      )}
    </div>
  );
};
