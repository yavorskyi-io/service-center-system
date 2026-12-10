import React from 'react';
import { Wrench, Package, Search, Plus, Laptop, ShieldCheck, UserCheck, LogOut, Users, Shield, ShieldAlert, User, Sun, Moon } from 'lucide-react';
import type { AuthUser } from '../types';
import type { ThemeMode } from '../utils/theme';
import { useLanguage, getRoleLabel } from '../utils/i18n';
import { Logo } from './Logo';

interface NavbarProps {
  activeTab: 'orders' | 'warehouse' | 'tracking' | 'clients' | 'staff' | 'security';
  setActiveTab: (tab: 'orders' | 'warehouse' | 'tracking' | 'clients' | 'staff' | 'security') => void;
  onOpenCreateModal: () => void;
  currentUser: AuthUser;
  onLogout: () => void;
  onOpenProfile: () => void;
  theme?: ThemeMode;
  onToggleTheme?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenCreateModal,
  currentUser,
  onLogout,
  onOpenProfile,
  theme = 'dark',
  onToggleTheme,
}) => {
  const { lang, toggleLang, tr } = useLanguage();
  const isAdmin = currentUser.role === 'ROLE_ADMIN';
  const isManager = currentUser.role === 'ROLE_MANAGER';

  const getRoleBadge = (role: string) => {
    if (role === 'ROLE_ADMIN') {
      return {
        label: getRoleLabel('ROLE_ADMIN', lang),
        icon: ShieldCheck,
        class: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
      };
    }
    if (role === 'ROLE_MANAGER') {
      return {
        label: getRoleLabel('ROLE_MANAGER', lang),
        icon: UserCheck,
        class: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
      };
    }
    if (role === 'ROLE_USER') {
      return {
        label: getRoleLabel('ROLE_USER', lang),
        icon: User,
        class: 'bg-sky-500/10 text-sky-400 border-sky-500/20'
      };
    }
    return {
      label: getRoleLabel('ROLE_TECHNICIAN', lang),
      icon: Wrench,
      class: 'bg-amber-500/10 text-amber-400 border-amber-500/20'
    };
  };

  const badge = getRoleBadge(currentUser.role);
  const BadgeIcon = badge.icon;

  return (
    <header className="sticky top-0 z-30 bg-[#111827]/95 backdrop-blur border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2">
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setActiveTab('orders')}>
              <Logo size="md" showBadge badgeText="CRM" />
            </div>
          </div>

          <nav className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-1 min-w-0">
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                activeTab === 'orders'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Laptop className="h-3.5 w-3.5" />
              <span>{tr('Замовлення', 'Orders')}</span>
            </button>

            <button
              onClick={() => setActiveTab('warehouse')}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                activeTab === 'warehouse'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Package className="h-3.5 w-3.5" />
              <span>{tr('Склад', 'Warehouse')}</span>
            </button>

            {(isAdmin || isManager) && (
              <button
                onClick={() => setActiveTab('clients')}
                className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  activeTab === 'clients'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Users className="h-3.5 w-3.5" />
                <span>{tr('Клієнти', 'Clients')}</span>
              </button>
            )}

            {isAdmin && (
              <button
                onClick={() => setActiveTab('staff')}
                className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  activeTab === 'staff'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Shield className="h-3.5 w-3.5" />
                <span>{tr('Персонал', 'Staff')}</span>
              </button>
            )}

            {isAdmin && (
              <button
                onClick={() => setActiveTab('security')}
                className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  activeTab === 'security'
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <ShieldAlert className="h-3.5 w-3.5" />
                <span>{tr('Аудит безпеки', 'Security Audit')}</span>
              </button>
            )}

            <button
              onClick={() => setActiveTab('tracking')}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                activeTab === 'tracking'
                  ? 'bg-slate-700 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Search className="h-3.5 w-3.5" />
              <span>{tr('Трекінг', 'Tracking')}</span>
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              title={tr('Перемкнути мову на англійську', 'Switch language to Ukrainian')}
              className="px-2 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-colors cursor-pointer text-[11px] font-mono font-semibold flex items-center gap-1 shrink-0"
            >
              <span className={lang === 'ua' ? 'text-indigo-400' : 'text-slate-500'}>UA</span>
              <span className="text-slate-600">/</span>
              <span className={lang === 'en' ? 'text-indigo-400' : 'text-slate-500'}>EN</span>
            </button>

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                title={theme === 'light' ? tr('Темна тема', 'Dark theme') : tr('Світла тема', 'Light theme')}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-colors cursor-pointer"
              >
                {theme === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5 text-amber-300" />}
              </button>
            )}

            <button
              onClick={onOpenProfile}
              title={`${badge.label} • ${tr('Профіль безпеки та 2FA', 'Security Profile & 2FA')}`}
              className={`flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg border font-medium cursor-pointer transition ${badge.class}`}
            >
              <BadgeIcon className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate max-w-[120px]">{currentUser.fullName}</span>
            </button>

            <button
              onClick={onOpenCreateModal}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm transition-all flex items-center gap-1.5 active:scale-95 whitespace-nowrap"
            >
              <Plus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{tr('Прийом техніки', 'New Order')}</span>
              <span className="sm:hidden">{tr('Прийом', 'New')}</span>
            </button>

            <button
              onClick={onLogout}
              title={tr('Вийти з акаунта', 'Sign out')}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-950/40 text-slate-400 hover:text-rose-400 hover:border-rose-500/30 border border-slate-700/60 transition-colors flex items-center gap-1 text-xs"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">{tr('Вийти', 'Logout')}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
