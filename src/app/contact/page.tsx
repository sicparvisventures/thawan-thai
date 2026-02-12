'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Navigation, Car } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { BottomNav } from '@/components/layout/BottomNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export default function ContactPage() {
  const openingHours = [
    { day: 'Maandag', hours: 'Gesloten' },
    { day: 'Dinsdag', hours: 'Rustdag' },
    { day: 'Woensdag', hours: '17:00 - 22:00' },
    { day: 'Donderdag', hours: '11:30 - 14:00 / 17:00 - 22:00' },
    { day: 'Vrijdag', hours: '11:30 - 14:00 / 17:00 - 22:00' },
    { day: 'Zaterdag', hours: '17:00 - 22:00' },
    { day: 'Zondag', hours: '11:30 - 14:00 / 17:00 - 22:00' },
  ];

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="px-4 py-6 pb-32">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-primary mb-2">Contact</h1>
          <p className="text-secondary">
            Neem contact met ons op of kom langs
          </p>
        </motion.div>

        <div className="space-y-6">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card padding="lg">
              <h2 className="text-lg font-semibold text-primary mb-4">
                Contactgegevens
              </h2>
              <div className="space-y-4">
                <a
                  href="tel:093240101"
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-primary/5 transition-colors"
                >
                  <div className="w-12 h-12 bg-brand-teal/10 rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-brand-teal" />
                  </div>
                  <div>
                    <p className="font-semibold text-primary">09/324 01 01</p>
                    <p className="text-sm text-secondary">Bel voor bestellingen</p>
                  </div>
                </a>

                <a
                  href="mailto:mail@thawanthai.be"
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-primary/5 transition-colors"
                >
                  <div className="w-12 h-12 bg-brand-gold/10 rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-brand-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-primary">mail@thawanthai.be</p>
                    <p className="text-sm text-secondary">E-mail ons</p>
                  </div>
                </a>
              </div>
            </Card>
          </motion.div>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card padding="lg">
              <h2 className="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand-teal" />
                Locatie
              </h2>
              
              <div className="mb-4">
                <p className="font-medium text-primary">J. Eggermontstraat 72</p>
                <p className="text-secondary">9050 Ledeberg</p>
              </div>

              <div className="bg-primary/5 rounded-xl p-4 mb-4">
                <p className="text-sm text-secondary mb-2">
                  <strong className="text-primary">Hoe te bereiken:</strong>
                </p>
                <p className="text-sm text-secondary">
                  Hoekgebouw aan het rond punt voor kerkplein Ledeberg, tegenover de nieuwe parkeertoren. 
                  Aan af- & oprit E17: Gent-Centrum - Alle richtingen - afrit nr.1
                </p>
              </div>

              <div className="flex items-start gap-3 mb-4">
                <Car className="w-5 h-5 text-brand-teal flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-primary text-sm">Parkeren</p>
                  <p className="text-sm text-secondary">
                    Gemakkelijk stationeren voor de eigen witte garagepoort voorbij de uitgang in zijstraat. 
                    Parking nabij: nieuwe parkeertoren & kerkplein.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 mb-4">
                <Navigation className="w-5 h-5 text-brand-teal flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-primary text-sm">Openbaar vervoer</p>
                  <p className="text-sm text-secondary">
                    Tram 4, bushaltes: Eggermontstraat - Hundelgemsesteenweg
                  </p>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=J.+Eggermontstraat+72,+9050+Ledeberg"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="primary" fullWidth>
                  <Navigation className="w-5 h-5 mr-2" />
                  Open in Google Maps
                </Button>
              </a>
            </Card>
          </motion.div>

          {/* Opening Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card padding="lg">
              <h2 className="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-brand-gold" />
                Openingsuren
              </h2>
              
              <div className="space-y-2">
                {openingHours.map((item) => (
                  <div
                    key={item.day}
                    className="flex justify-between items-center py-2 border-b border-border last:border-0"
                  >
                    <span className="font-medium text-primary">{item.day}</span>
                    <span className={`${
                      item.hours === 'Gesloten' || item.hours === 'Rustdag'
                        ? 'text-secondary'
                        : 'text-brand-teal font-medium'
                    }`}>
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-3 bg-brand-gold/10 rounded-xl">
                <p className="text-sm text-secondary">
                  Op officiële feestdagen zijn we open (behalve maandag en dinsdag).
                </p>
              </div>
            </Card>
          </motion.div>

          {/* Business Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card padding="lg">
              <h2 className="text-lg font-semibold text-primary mb-4">
                Bedrijfsgegevens
              </h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-secondary">Bedrijfsnaam</span>
                  <span className="text-primary">Orchidee bv</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary">BTW nummer</span>
                  <span className="text-primary">BE 0458.237.797</span>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Extra spacing */}
      <div className="h-8" />

      <Footer />
      <BottomNav />
    </main>
  );
}

