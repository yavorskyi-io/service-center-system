import React, { useEffect, useState } from 'react';
import type { StaffMember } from '../types';
import { api } from '../services/api';
import { useLanguage, getRoleLabel } from '../utils/i18n';
import { Shield, UserCheck, Wrench, ShieldCheck, Key, Phone, CheckCircle2, User, Lock } from 'lucide-react';

export const StaffView: React.FC = () => {
  const { lang, tr } = useLanguage();
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getStaff().then(data => {
      setStaff(data);
      setLoading(false);
    });
  }, []);

  const getRoleInfo = (role: string) => {
    if (role === 'ROLE_ADMIN') {
      return {
        label: getRoleLabel(role, lang),
        badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
        icon: ShieldCheck,
        description: tr(
          'Повний системний доступ: фінансова аналітика, видалення замовлень, керування складом із собівартістю та персоналом.',
          'Full system access: financial analytics, order deletion, warehouse management with cost prices, and staff administration.'
        )
      };
    }
    if (role === 'ROLE_MANAGER') {
      return {
        label: getRoleLabel(role, lang),
        badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        icon: UserCheck,
        description: tr(
          'Робота з клієнтами: повна клієнтська база, узгодження кошторисів, видача техніки та проведення оплат.',
          'Client operations: full client directory, estimate approvals, device handovers, and payment processing.'
        )
      };
    }
    if (role === 'ROLE_USER' || role === 'ROLE_CLIENT') {
      return {
        label: tr('Користувач (Клієнт)', 'User (Client)'),
        badge: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
        icon: User,
        description: tr(
          'Зовнішній обліковий запис клієнта: доступ лише до власного профілю безпеки, 2FA, власних заявок та онлайн-трекінгу.',
          'External client account: access limited to personal security profile, 2FA, own orders, and online tracking.'
        )
      };
    }
    return {
      label: getRoleLabel(role, lang),
      badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      icon: Wrench,
      description: tr(
        'Робочий процес: первинний прийом техніки, діагностика, ремонт та наявність запчастин (без доступу до комерційних фінансів).',
        'Technical workflow: device intake, diagnostics, repair execution, and parts availability (no access to commercial financials).'
      )
    };
  };

  return (
    <div className="max-w-7xl mx-auto py-2">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Shield className="h-5 w-5 text-blue-400" />
            {tr('Персонал та облікові записи CRM', 'Staff & CRM Accounts')}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {tr(
              'Контроль облікових записів співробітників сервісного центру та матриця прав доступу (RBAC)',
              'Service center staff account management and Role-Based Access Control (RBAC) matrix'
            )}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-6">
        <div className="p-4 rounded-xl border border-blue-500/30 bg-blue-950/20">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="h-4 w-4 text-blue-400" />
            <h3 className="text-xs font-bold text-white">{getRoleLabel('ROLE_ADMIN', lang)}</h3>
          </div>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            {tr(
              'Повний доступ до всієї системи: загальна каса, чистий прибуток, видалення замовлень, оприбуткування складу із собівартістю та керування персоналом.',
              'Full access to the entire system: total revenue, net profit, order deletion, warehouse stock with cost prices, and staff management.'
            )}
          </p>
        </div>

        <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-950/20">
          <div className="flex items-center gap-2 mb-2">
            <UserCheck className="h-4 w-4 text-emerald-400" />
            <h3 className="text-xs font-bold text-white">{tr('Менеджер сервісу', 'Service Manager')}</h3>
          </div>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            {tr(
              'Клієнтський менеджмент: доступ до всієї клієнтської бази, узгодження вартості з клієнтом, видача готових пристроїв, прийом оплат та роздрібні ціни.',
              'Client management: access to full client database, cost approval with clients, device handover, payment collection, and retail prices.'
            )}
          </p>
        </div>

        <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-950/20">
          <div className="flex items-center gap-2 mb-2">
            <Wrench className="h-4 w-4 text-amber-400" />
            <h3 className="text-xs font-bold text-white">{tr('Прийомщик техніки', 'Repair Technician')}</h3>
          </div>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            {tr(
              'Технічний цикл: оформлення прийому пристроїв, діагностика несправностей, взяття в роботу, списання запчастин зі складу (фінанси та закупівля сховані).',
              'Technical cycle: device intake registration, fault diagnostics, repair work, and parts allocation from stock (financials and purchase prices hidden).'
            )}
          </p>
        </div>
      </div>

      <div className="bg-[#111827] border border-slate-800 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/90 border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">{tr('Співробітник', 'Employee')}</th>
                <th className="py-3 px-4">{tr('Логін (Username)', 'Username')}</th>
                <th className="py-3 px-4">{tr('Посадова роль', 'Role')}</th>
                <th className="py-3 px-4">{tr('Контактний телефон', 'Phone Number')}</th>
                <th className="py-3 px-4 text-center">{tr('Статус доступу', 'Access Status')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {loading ? (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-slate-500">
                    {tr('Завантаження списку персоналу...', 'Loading staff list...')}
                  </td>
                </tr>
              ) : (
                staff.map(member => {
                  const role = getRoleInfo(member.role);
                  const Icon = role.icon;
                  return (
                    <tr key={member.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3 px-4 font-semibold text-white">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-xs text-slate-200">
                            {member.fullName.charAt(0)}
                          </div>
                          <span>{member.fullName}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-300">
                        <div className="flex items-center gap-1.5">
                          <Key className="h-3 w-3 text-slate-500" />
                          <span>{member.username}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold border ${role.badge}`}>
                          <Icon className="h-3.5 w-3.5" />
                          <span>{role.label}</span>
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-300 whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                          <Phone className="h-3 w-3 text-slate-500" />
                          <span>{member.phone || '—'}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center">
                        {member.isLocked ? (
                          <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 font-medium">
                            <Lock className="h-3 w-3" />
                            <span>{tr('Заблоковано', 'Locked')}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                            <CheckCircle2 className="h-3 w-3" />
                            <span>{tr('Активний', 'Active')}</span>
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
