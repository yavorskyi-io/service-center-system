import React from 'react';
import type { Order, AuthUser } from '../types';
import { ClipboardList, Clock, CheckCircle2, DollarSign, Wrench, Search, PackageCheck } from 'lucide-react';
import { useLanguage } from '../utils/i18n';

interface StatsCardsProps {
  orders: Order[];
  currentUser: AuthUser;
}

export const StatsCards: React.FC<StatsCardsProps> = ({ orders, currentUser }) => {
  const { lang, tr } = useLanguage();
  const locale = lang === 'en' ? 'en-US' : 'uk-UA';

  const totalOrders = orders.length;
  const inProgress = orders.filter(o => o.status === 'IN_PROGRESS' || o.status === 'IN_DIAGNOSTICS' || o.status === 'PENDING_APPROVAL').length;
  const ready = orders.filter(o => o.status === 'READY_FOR_PICKUP').length;
  const totalRevenue = orders.reduce((sum, o) => sum + (o.totalCost || 0), 0);

  const getStats = () => {
    if (currentUser.role === 'ROLE_TECHNICIAN') {
      const inDiag = orders.filter(o => o.status === 'NEW' || o.status === 'IN_DIAGNOSTICS').length;
      const inRepair = orders.filter(o => o.status === 'IN_PROGRESS' || o.status === 'PENDING_APPROVAL').length;
      const done = orders.filter(o => o.status === 'READY_FOR_PICKUP' || o.status === 'COMPLETED').length;

      return [
        {
          label: tr('Всього замовлень', 'Total Orders'),
          value: totalOrders,
          icon: ClipboardList,
          color: 'text-blue-400',
          bg: 'bg-blue-500/10'
        },
        {
          label: tr('На діагностику', 'For Diagnostics'),
          value: inDiag,
          icon: Search,
          color: 'text-amber-400',
          bg: 'bg-amber-500/10'
        },
        {
          label: tr('В процесі ремонту', 'In Repair'),
          value: inRepair,
          icon: Wrench,
          color: 'text-cyan-400',
          bg: 'bg-cyan-500/10'
        },
        {
          label: tr('Відремонтовано', 'Repaired'),
          value: done,
          icon: PackageCheck,
          color: 'text-emerald-400',
          bg: 'bg-emerald-500/10'
        }
      ];
    }

    if (currentUser.role === 'ROLE_MANAGER') {
      const pendingApproval = orders.filter(o => o.status === 'PENDING_APPROVAL' || o.status === 'IN_DIAGNOSTICS').length;

      return [
        {
          label: tr('Всього замовлень', 'Total Orders'),
          value: totalOrders,
          icon: ClipboardList,
          color: 'text-blue-400',
          bg: 'bg-blue-500/10'
        },
        {
          label: tr('Потребують узгодження', 'Pending Approval'),
          value: pendingApproval,
          icon: Clock,
          color: 'text-amber-400',
          bg: 'bg-amber-500/10'
        },
        {
          label: tr('Очікують видачі клієнту', 'Ready for Pickup'),
          value: ready,
          icon: CheckCircle2,
          color: 'text-emerald-400',
          bg: 'bg-emerald-500/10'
        },
        {
          label: tr('Каса сервісу', 'Service Revenue'),
          value: `${totalRevenue.toLocaleString(locale)} ₴`,
          icon: DollarSign,
          color: 'text-emerald-300',
          bg: 'bg-emerald-500/10'
        }
      ];
    }

    return [
      {
        label: tr('Всього замовлень', 'Total Orders'),
        value: totalOrders,
        icon: ClipboardList,
        color: 'text-blue-400',
        bg: 'bg-blue-500/10'
      },
      {
        label: tr('В роботі / Діагностика', 'In Progress / Diagnostics'),
        value: inProgress,
        icon: Clock,
        color: 'text-amber-400',
        bg: 'bg-amber-500/10'
      },
      {
        label: tr('Готові до видачі', 'Ready for Pickup'),
        value: ready,
        icon: CheckCircle2,
        color: 'text-emerald-400',
        bg: 'bg-emerald-500/10'
      },
      {
        label: tr('Загальний обіг', 'Total Revenue'),
        value: `${totalRevenue.toLocaleString(locale)} ₴`,
        icon: DollarSign,
        color: 'text-slate-300',
        bg: 'bg-slate-800'
      }
    ];
  };

  const stats = getStats();

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-6">
      {stats.map((item, idx) => {
        const Icon = item.icon;
        return (
          <div
            key={idx}
            className="p-4 rounded-xl border border-slate-800 bg-[#111827] flex items-center justify-between transition-colors hover:border-slate-700"
          >
            <div>
              <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">{item.label}</p>
              <p className="text-xl sm:text-2xl font-bold text-white mt-1 font-sans">{item.value}</p>
            </div>
            <div className={`p-2.5 rounded-lg ${item.bg} ${item.color}`}>
              <Icon className="h-5 w-5" />
            </div>
          </div>
        );
      })}
    </div>
  );
};
