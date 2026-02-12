'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Check } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { useAdminStore } from '@/lib/store/admin';

const DAYS = [
  { value: 0, label: 'Zondag', short: 'Zo' },
  { value: 1, label: 'Maandag', short: 'Ma' },
  { value: 2, label: 'Dinsdag', short: 'Di' },
  { value: 3, label: 'Woensdag', short: 'Wo' },
  { value: 4, label: 'Donderdag', short: 'Do' },
  { value: 5, label: 'Vrijdag', short: 'Vr' },
  { value: 6, label: 'Zaterdag', short: 'Za' },
];

const TIME_OPTIONS = [
  '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30',
  '20:00', '20:30', '21:00', '21:30', '22:00', '22:30', '23:00'
];

const INTERVAL_OPTIONS = [
  { value: 10, label: '10 minuten' },
  { value: 15, label: '15 minuten' },
  { value: 20, label: '20 minuten' },
  { value: 30, label: '30 minuten' },
];

const PREP_TIME_OPTIONS = [
  { value: 15, label: '15 minuten' },
  { value: 20, label: '20 minuten' },
  { value: 30, label: '30 minuten' },
  { value: 45, label: '45 minuten' },
  { value: 60, label: '60 minuten' },
];

export default function TimeSlotsPage() {
  const router = useRouter();
  const { isAuthenticated, timeSlotConfig, updateTimeSlotConfig } = useAdminStore();
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/admin/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return null;
  }

  const handleToggleEnabled = () => {
    updateTimeSlotConfig({ enabled: !timeSlotConfig.enabled });
    showSaved();
  };

  const handleTimeChange = (field: string, value: string) => {
    updateTimeSlotConfig({ [field]: value });
    showSaved();
  };

  const handleNumberChange = (field: string, value: number) => {
    updateTimeSlotConfig({ [field]: value });
    showSaved();
  };

  const handleDayToggle = (field: 'lunchDays' | 'dinnerDays', day: number) => {
    const currentDays = timeSlotConfig[field];
    const newDays = currentDays.includes(day)
      ? currentDays.filter(d => d !== day)
      : [...currentDays, day].sort();
    updateTimeSlotConfig({ [field]: newDays });
    showSaved();
  };

  const showSaved = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="px-4 py-6 pb-32">
        {/* Page Header */}
        <div className="flex items-center gap-3 mb-6">
          <Link
            href="/admin"
            className="p-2 rounded-xl hover:bg-primary/5 transition-colors ios-press"
          >
            <ArrowLeft className="w-6 h-6 text-primary" />
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-primary">Tijdsloten</h1>
            <p className="text-sm text-secondary">Beheer ophaal tijden</p>
          </div>
          {saved && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-1 text-success text-sm font-medium"
            >
              <Check className="w-4 h-4" />
              Opgeslagen
            </motion.div>
          )}
        </div>

        <div className="space-y-6">
          {/* Enable/Disable Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="bg-surface rounded-2xl border border-border overflow-hidden">
              <div className="flex items-center justify-between px-4 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-thawan-green/10 rounded-lg flex items-center justify-center">
                    <Clock className="w-4 h-4 text-thawan-green" />
                  </div>
                  <div>
                    <span className="text-primary font-medium">Bestellingen Actief</span>
                    <p className="text-xs text-secondary">Sta klanten toe om te bestellen</p>
                  </div>
                </div>
                <button
                  onClick={handleToggleEnabled}
                  className={`relative w-12 h-7 rounded-full transition-colors ${
                    timeSlotConfig.enabled ? 'bg-thawan-green' : 'bg-secondary/30'
                  }`}
                >
                  <motion.div
                    className="absolute top-0.5 w-6 h-6 bg-white rounded-full shadow-sm"
                    animate={{ left: timeSlotConfig.enabled ? '22px' : '2px' }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Lunch Settings */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="text-xs font-semibold text-secondary uppercase tracking-wider mb-2 px-4">
              Lunch
            </h2>
            <div className="bg-surface rounded-2xl border border-border overflow-hidden">
              {/* Lunch Times */}
              <div className="px-4 py-3 border-b border-border">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-primary font-medium">Lunch Uren</span>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={timeSlotConfig.lunchStart}
                    onChange={(e) => handleTimeChange('lunchStart', e.target.value)}
                    className="flex-1 bg-primary/5 border-0 rounded-xl px-3 py-2.5 text-primary text-sm focus:outline-none focus:ring-2 focus:ring-thawan-green/20"
                  >
                    {TIME_OPTIONS.map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                  <span className="text-secondary">tot</span>
                  <select
                    value={timeSlotConfig.lunchEnd}
                    onChange={(e) => handleTimeChange('lunchEnd', e.target.value)}
                    className="flex-1 bg-primary/5 border-0 rounded-xl px-3 py-2.5 text-primary text-sm focus:outline-none focus:ring-2 focus:ring-thawan-green/20"
                  >
                    {TIME_OPTIONS.map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Lunch Days */}
              <div className="px-4 py-3">
                <span className="text-primary font-medium block mb-3">Lunch Dagen</span>
                <div className="flex gap-2">
                  {DAYS.map(day => (
                    <button
                      key={day.value}
                      onClick={() => handleDayToggle('lunchDays', day.value)}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                        timeSlotConfig.lunchDays.includes(day.value)
                          ? 'bg-thawan-green text-white'
                          : 'bg-primary/5 text-secondary'
                      }`}
                    >
                      {day.short}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Dinner Settings */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-xs font-semibold text-secondary uppercase tracking-wider mb-2 px-4">
              Diner
            </h2>
            <div className="bg-surface rounded-2xl border border-border overflow-hidden">
              {/* Dinner Times */}
              <div className="px-4 py-3 border-b border-border">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-primary font-medium">Diner Uren</span>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={timeSlotConfig.dinnerStart}
                    onChange={(e) => handleTimeChange('dinnerStart', e.target.value)}
                    className="flex-1 bg-primary/5 border-0 rounded-xl px-3 py-2.5 text-primary text-sm focus:outline-none focus:ring-2 focus:ring-thawan-green/20"
                  >
                    {TIME_OPTIONS.map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                  <span className="text-secondary">tot</span>
                  <select
                    value={timeSlotConfig.dinnerEnd}
                    onChange={(e) => handleTimeChange('dinnerEnd', e.target.value)}
                    className="flex-1 bg-primary/5 border-0 rounded-xl px-3 py-2.5 text-primary text-sm focus:outline-none focus:ring-2 focus:ring-thawan-green/20"
                  >
                    {TIME_OPTIONS.map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Dinner Days */}
              <div className="px-4 py-3">
                <span className="text-primary font-medium block mb-3">Diner Dagen</span>
                <div className="flex gap-2">
                  {DAYS.map(day => (
                    <button
                      key={day.value}
                      onClick={() => handleDayToggle('dinnerDays', day.value)}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                        timeSlotConfig.dinnerDays.includes(day.value)
                          ? 'bg-thawan-green text-white'
                          : 'bg-primary/5 text-secondary'
                      }`}
                    >
                      {day.short}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* General Settings */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-xs font-semibold text-secondary uppercase tracking-wider mb-2 px-4">
              Algemeen
            </h2>
            <div className="bg-surface rounded-2xl border border-border overflow-hidden">
              {/* Interval */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                <div>
                  <span className="text-primary font-medium">Interval</span>
                  <p className="text-xs text-secondary">Tijd tussen slots</p>
                </div>
                <select
                  value={timeSlotConfig.interval}
                  onChange={(e) => handleNumberChange('interval', Number(e.target.value))}
                  className="bg-primary/5 border-0 rounded-xl px-3 py-2 text-primary text-sm focus:outline-none focus:ring-2 focus:ring-thawan-green/20"
                >
                  {INTERVAL_OPTIONS.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>

              {/* Prep Time */}
              <div className="flex items-center justify-between px-4 py-3">
                <div>
                  <span className="text-primary font-medium">Bereidingstijd</span>
                  <p className="text-xs text-secondary">Minimale voorbereidingstijd</p>
                </div>
                <select
                  value={timeSlotConfig.prepTime}
                  onChange={(e) => handleNumberChange('prepTime', Number(e.target.value))}
                  className="bg-primary/5 border-0 rounded-xl px-3 py-2 text-primary text-sm focus:outline-none focus:ring-2 focus:ring-thawan-green/20"
                >
                  {PREP_TIME_OPTIONS.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-thawan-yellow-soft rounded-2xl p-4 border border-thawan-gold/20"
          >
            <p className="text-sm text-primary">
              <strong>Let op:</strong> Maandag en dinsdag zijn automatisch gesloten. 
              Klanten kunnen alleen bestellen tijdens de ingestelde uren op de geselecteerde dagen.
            </p>
          </motion.div>
        </div>
      </div>

      <BottomNav />
    </main>
  );
}

