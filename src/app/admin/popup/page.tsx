'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, MessageSquare, Eye, EyeOff, Save } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Input';
import { useAdminStore } from '@/lib/store/admin';

export default function AdminPopupPage() {
  const router = useRouter();
  const { isAuthenticated, popupMessage, updatePopupMessage } = useAdminStore();
  const [message, setMessage] = useState('');
  const [isEnabled, setIsEnabled] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/admin/login');
    } else {
      setMessage(popupMessage.message);
      setIsEnabled(popupMessage.isEnabled);
    }
  }, [isAuthenticated, router, popupMessage]);

  if (!isAuthenticated) {
    return null;
  }

  const handleSave = () => {
    setIsSaving(true);
    updatePopupMessage(message, isEnabled);
    setSaved(true);
    setTimeout(() => {
      setIsSaving(false);
      setSaved(false);
    }, 2000);
  };

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="px-4 py-6 pb-32 max-w-3xl mx-auto">
        {/* Page Header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => router.push('/admin')}
            className="p-2 rounded-xl hover:bg-primary/5 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-primary" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-primary">Popup Beheer</h1>
            <p className="text-sm text-secondary">Beheer de homepage popup</p>
          </div>
        </div>

        {/* Preview */}
        <Card padding="lg" className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Eye className="w-5 h-5 text-brand-teal" />
            <h2 className="text-lg font-semibold text-primary">Voorbeeld</h2>
          </div>
          {isEnabled && message ? (
            <div className="p-4 bg-brand-orange/10 border border-brand-orange/30 rounded-xl">
              <p className="text-primary whitespace-pre-wrap">{message}</p>
            </div>
          ) : (
            <div className="p-4 bg-secondary/10 border border-border rounded-xl text-center">
              <p className="text-secondary">Popup is uitgeschakeld of leeg</p>
            </div>
          )}
        </Card>

        {/* Settings */}
        <Card padding="lg" className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare className="w-5 h-5 text-brand-teal" />
            <h2 className="text-lg font-semibold text-primary">Instellingen</h2>
          </div>

          <div className="space-y-4">
            {/* Enable/Disable Toggle */}
            <div className="flex items-center justify-between p-4 bg-primary/5 rounded-xl">
              <div>
                <p className="font-medium text-primary">Popup weergeven</p>
                <p className="text-sm text-secondary">
                  {isEnabled ? 'Popup wordt getoond op de homepage' : 'Popup is verborgen'}
                </p>
              </div>
              <button
                onClick={() => setIsEnabled(!isEnabled)}
                className={`relative w-14 h-8 rounded-full transition-colors ${
                  isEnabled ? 'bg-brand-teal' : 'bg-secondary/30'
                }`}
              >
                <span
                  className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                    isEnabled ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Message Input */}
            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Popup bericht
              </label>
              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Voer hier het popup bericht in..."
                rows={6}
                className="w-full"
              />
              <p className="mt-2 text-xs text-secondary">
                Dit bericht wordt getoond in een opvallende popup bovenaan de homepage.
              </p>
            </div>
          </div>
        </Card>

        {/* Save Button */}
        <div className="flex gap-3">
          <Button
            variant="primary"
            fullWidth
            onClick={handleSave}
            isLoading={isSaving}
            className="relative"
          >
            {saved ? (
              <>
                <span className="text-success">Opgeslagen!</span>
              </>
            ) : (
              <>
                <Save className="w-5 h-5 mr-2" />
                Opslaan
              </>
            )}
          </Button>
        </div>

        {/* Info */}
        <div className="mt-6 p-4 bg-brand-cream rounded-xl">
          <p className="text-sm text-secondary">
            <strong className="text-primary">Tip:</strong> Gebruik de popup om belangrijke mededelingen te delen, zoals wegenwerken, speciale openingstijden, of andere belangrijke informatie voor klanten.
          </p>
        </div>
      </div>

      <BottomNav />
    </main>
  );
}

