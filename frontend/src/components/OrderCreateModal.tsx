import React, { useState, useEffect } from 'react';
import type { CreateOrderPayload, AuthUser } from '../types';
import { useLanguage } from '../utils/i18n';
import { X, Check, AlertCircle } from 'lucide-react';

interface OrderCreateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateOrderPayload) => Promise<void>;
  isStaff?: boolean;
  currentUser?: AuthUser | null;
}

export const OrderCreateModal: React.FC<OrderCreateModalProps> = ({ 
  isOpen, 
  onClose, 
  onSubmit,
  isStaff = false,
  currentUser = null
}) => {
  const { tr } = useLanguage();
  const [formData, setFormData] = useState<CreateOrderPayload>({
    clientName: '',
    clientPhone: '+380',
    clientEmail: '',
    deviceType: 'Ноутбук',
    brand: '',
    model: '',
    serialNumberOrImei: '',
    appearanceNotes: '',
    defectDescription: '',
    priority: 'MEDIUM',
    estimatedCost: 500,
  });

  useEffect(() => {
    if (isOpen && currentUser && (currentUser.role === 'ROLE_USER' || currentUser.role === 'ROLE_CLIENT')) {
      setFormData(prev => ({
        ...prev,
        clientName: prev.clientName || currentUser.fullName || '',
        clientEmail: prev.clientEmail || currentUser.email || ''
      }));
    }
  }, [isOpen, currentUser]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.clientName.trim()) {
      setError(tr('Вкажіть ПІБ клієнта', 'Please enter client full name'));
      return;
    }
    if (formData.clientPhone.trim().length < 10) {
      setError(tr('Вкажіть коректний номер телефону (+380...)', 'Please enter a valid phone number (+380...)'));
      return;
    }
    if (!formData.brand.trim() || !formData.model.trim()) {
      setError(tr('Вкажіть бренд та модель техніки', 'Please specify device brand and model'));
      return;
    }
    if (!formData.defectDescription.trim()) {
      setError(tr('Опишіть заявлену несправність', 'Please describe the reported defect'));
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await onSubmit(formData);
      onClose();
    } catch (err: any) {
      setError(err.message || tr('Помилка при створенні замовлення', 'Failed to create order'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-[#111827] border border-slate-700 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#0B0F19]/60">
          <div>
            <h3 className="text-base font-bold text-white">
              {isStaff
                ? tr('Оформлення квитанції прийому техніки', 'Device Intake Receipt')
                : tr('Запис на ремонт техніки', 'Book a Device Repair')}
            </h3>
            <p className="text-xs text-slate-400">
              {isStaff 
                ? tr('Реєстрація клієнта та обладнання в базі сервісного центру', 'Register client and equipment in the service center database') 
                : tr("Заповніть форму, і наш менеджер зв'яжеться з вами протягом 15 хвилин", 'Fill out the form and our manager will contact you within 15 minutes')}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {error && (
            <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              {tr('1. Контактні дані', '1. Contact Details')}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <input
                  type="text"
                  placeholder={tr('Ваше ПІБ або назва компанії *', 'Full name or company name *')}
                  value={formData.clientName}
                  onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                  className="w-full px-3 py-2 bg-[#0B0F19] border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500 placeholder:text-slate-500"
                />
              </div>
              <div>
                <input
                  type="tel"
                  placeholder={tr('Номер телефону (+380...) *', 'Phone number (+380...) *')}
                  value={formData.clientPhone}
                  onChange={(e) => setFormData({ ...formData, clientPhone: e.target.value })}
                  className="w-full px-3 py-2 bg-[#0B0F19] border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500 placeholder:text-slate-500 font-mono"
                />
              </div>
            </div>
            <div className="mt-2">
              <input
                type="email"
                placeholder={tr('Електронна пошта (опціонально для квитанцій)', 'Email address (optional for receipts)')}
                value={formData.clientEmail || ''}
                onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
                className="w-full px-3 py-2 bg-[#0B0F19] border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500 placeholder:text-slate-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              {tr('2. Інформація про техніку', '2. Device Information')}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <select
                  value={formData.deviceType}
                  onChange={(e) => setFormData({ ...formData, deviceType: e.target.value })}
                  className="w-full px-3 py-2 bg-[#0B0F19] border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="Ноутбук">{tr('Ноутбук', 'Laptop')}</option>
                  <option value="Смартфон">{tr('Смартфон', 'Smartphone')}</option>
                  <option value="Планшет">{tr('Планшет', 'Tablet')}</option>
                  <option value="ПК">{tr('Системний блок / ПК', 'Desktop / PC')}</option>
                  <option value="Монітор">{tr('Монітор', 'Monitor')}</option>
                  <option value="Навушники">{tr('Навушники / Акустика', 'Headphones / Audio')}</option>
                  <option value="Інше">{tr('Інша техніка', 'Other Device')}</option>
                </select>
              </div>
              <div>
                <input
                  type="text"
                  placeholder={tr('Бренд (Apple, Asus, Lenovo...) *', 'Brand (Apple, Asus, Lenovo...) *')}
                  value={formData.brand}
                  onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                  className="w-full px-3 py-2 bg-[#0B0F19] border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500 placeholder:text-slate-500"
                />
              </div>
              <div>
                <input
                  type="text"
                  placeholder={tr('Модель (напр. iPhone 13 Pro) *', 'Model (e.g. iPhone 13 Pro) *')}
                  value={formData.model}
                  onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                  className="w-full px-3 py-2 bg-[#0B0F19] border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500 placeholder:text-slate-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
              <input
                type="text"
                placeholder={tr('Серійний номер (S/N) або IMEI', 'Serial number (S/N) or IMEI')}
                value={formData.serialNumberOrImei || ''}
                onChange={(e) => setFormData({ ...formData, serialNumberOrImei: e.target.value })}
                className="w-full px-3 py-2 bg-[#0B0F19] border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500 placeholder:text-slate-500 font-mono"
              />
              <input
                type="text"
                placeholder={tr('Зовнішній стан (подряпини, комплектація)', 'Physical condition (scratches, accessories)')}
                value={formData.appearanceNotes || ''}
                onChange={(e) => setFormData({ ...formData, appearanceNotes: e.target.value })}
                className="w-full px-3 py-2 bg-[#0B0F19] border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500 placeholder:text-slate-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              {tr('3. Опис проблеми та пріоритет', '3. Issue Description & Priority')}
            </label>
            <textarea
              rows={3}
              placeholder={tr(
                'Детально опишіть ознаки несправності (не вмикається, розбитий екран, шумить кулер, потрапила вода)... *',
                "Describe the issue in detail (won't turn on, cracked screen, noisy fan, liquid damage)... *"
              )}
              value={formData.defectDescription}
              onChange={(e) => setFormData({ ...formData, defectDescription: e.target.value })}
              className="w-full px-3 py-2 bg-[#0B0F19] border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500 placeholder:text-slate-500 leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                {tr('Терміновість виконання', 'Priority / Urgency')}
              </label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                className="w-full px-3 py-2 bg-[#0B0F19] border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
              >
                <option value="LOW">{tr('Звичайна черга', 'Standard queue (Low)')}</option>
                <option value="MEDIUM">{tr('Стандартний ремонт (1-3 дні)', 'Standard repair (1–3 days)')}</option>
                <option value="HIGH">{tr('Високий пріоритет (до 24 год)', 'High priority (within 24h)')}</option>
                <option value="URGENT">{tr('Терміново (день у день)', 'Urgent (same day)')}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                {tr('Орієнтовний бюджет (₴)', 'Estimated Budget (₴)')}
              </label>
              <input
                type="number"
                min="0"
                step="50"
                value={formData.estimatedCost}
                onChange={(e) => setFormData({ ...formData, estimatedCost: Number(e.target.value) })}
                className="w-full px-3 py-2 bg-[#0B0F19] border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500 font-mono"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              {tr('Скасувати', 'Cancel')}
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-sm transition-all flex items-center gap-1.5 disabled:opacity-50 active:scale-95"
            >
              {loading ? (
                <span>{tr('Відправка даних...', 'Submitting...')}</span>
              ) : (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>{isStaff ? tr('Оформити квитанцію', 'Create Receipt') : tr('Надіслати заявку на ремонт', 'Submit Repair Request')}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
