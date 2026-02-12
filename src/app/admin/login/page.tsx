'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Lock, AlertCircle } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAdminStore } from '@/lib/store/admin';

export default function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const login = useAdminStore((state) => state.login);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const success = await login(password);
      
      if (success) {
        router.push('/admin');
      } else {
        setError('Ongeldig wachtwoord');
      }
    } catch {
      setError('Er is een fout opgetreden');
    }
    
    setIsLoading(false);
  };

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-sm mx-auto"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-brand-teal/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-brand-teal" />
            </div>
            <h1 className="text-2xl font-bold text-primary mb-2">Admin Login</h1>
            <p className="text-secondary">
              Voer het wachtwoord in om toegang te krijgen tot het admin panel.
            </p>
          </div>

          <Card padding="lg">
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                type="password"
                label="Wachtwoord"
                placeholder="Voer wachtwoord in"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                leftIcon={<Lock className="w-5 h-5" />}
                error={error}
              />

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-error text-sm"
                >
                  <AlertCircle className="w-4 h-4" />
                  <span>{error}</span>
                </motion.div>
              )}

              <Button
                type="submit"
                variant="primary"
                fullWidth
                isLoading={isLoading}
              >
                Inloggen
              </Button>
            </form>
          </Card>

          <p className="mt-6 text-center text-sm text-secondary">
            Wachtwoord vergeten? Neem contact op met de beheerder.
          </p>
        </motion.div>
      </div>

      <BottomNav />
    </main>
  );
}

