'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ChevronRight,
  UtensilsCrossed,
  Leaf,
  Star,
  X
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { BottomNav } from '@/components/layout/BottomNav';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { isRestaurantOpen } from '@/lib/utils/format';
import { useAdminStore } from '@/lib/store/admin';

export default function HomePage() {
  const { isOpen, message } = isRestaurantOpen();
  const { popupMessage } = useAdminStore();
  const [isPopupVisible, setIsPopupVisible] = useState(true);

  const features = [
    {
      icon: UtensilsCrossed,
      title: 'Authentieke Recepten',
      description: 'Traditionele Thaise gerechten bereid volgens originele recepten',
    },
    {
      icon: Leaf,
      title: 'Verse Ingrediënten',
      description: 'Altijd eerste keus ingrediënten, dagelijks vers bereid',
    },
    {
      icon: Star,
      title: 'Eigen Bereiding',
      description: 'Alles wordt met zorg in eigen keuken bereid',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Popup Banner */}
      <AnimatePresence>
        {popupMessage.isEnabled && popupMessage.message && isPopupVisible && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="relative bg-thawan-gold text-white py-3 px-4 z-40 shadow-[0_2px_8px_rgba(229,160,0,0.3)]"
          >
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
              <p className="text-sm md:text-base flex-1 text-center font-medium">
                {popupMessage.message}
              </p>
              <button
                onClick={() => setIsPopupVisible(false)}
                className="p-1 rounded-full hover:bg-white/20 transition-colors flex-shrink-0"
                aria-label="Sluit popup"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[85vh] md:min-h-[70vh] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/illustratie3.jpg"
            alt="Thawan Thai"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-thawan-green/70 via-thawan-green/50 to-thawan-green/80" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              Thawan Thai
            </h1>
            <p className="text-xl md:text-2xl text-thawan-gold font-medium mb-2">
              Take-Away
            </p>
            <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
              Authentieke Thaise keuken in Ledeberg. Verse ingrediënten, 
              traditionele recepten, bereid met passie.
            </p>

            {/* Status Badge */}
            <div className="flex justify-center mb-8">
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-sm ${
                isOpen 
                  ? 'bg-thawan-gold/25 text-white border border-thawan-gold/50' 
                  : 'bg-white/15 text-white border border-white/30'
              }`}>
                <span className={`w-2 h-2 rounded-full ${
                  isOpen ? 'bg-thawan-gold animate-pulse' : 'bg-white/60'
                }`} />
                <span className="font-medium">{message}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/menu">
                <Button variant="gold" size="lg" className="w-full sm:w-auto">
                  Bekijk Menu
                  <ChevronRight className="w-5 h-5 ml-1" />
                </Button>
              </Link>
              <a href="tel:093240101">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto bg-white/15 border-white/40 text-white hover:bg-white/25 backdrop-blur-sm shadow-none">
                  <Phone className="w-5 h-5 mr-2" />
                  Bel ons
                </Button>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#FFFEF7"/>
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 thawan-gradient-warm">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card padding="lg" className="h-full text-center">
                  <div className="w-14 h-14 bg-thawan-green/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-7 h-7 text-thawan-green" />
                  </div>
                  <h3 className="text-lg font-semibold text-primary mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-secondary">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 px-4 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Opening Hours */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card padding="lg">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-thawan-gold/15 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-thawan-gold" />
                  </div>
                  <h2 className="text-xl font-semibold text-primary">
                    Openingsuren
                  </h2>
                </div>
                <div className="space-y-0 hours-table">
                  {[
                    { day: 'Maandag', hours: 'Gesloten', closed: true },
                    { day: 'Dinsdag', hours: 'Rustdag', closed: true },
                    { day: 'Woensdag', hours: '17:00 - 22:00', closed: false },
                    { day: 'Donderdag', hours: '11:30 - 14:00 / 17:00 - 22:00', closed: false },
                    { day: 'Vrijdag', hours: '11:30 - 14:00 / 17:00 - 22:00', closed: false },
                    { day: 'Zaterdag', hours: '17:00 - 22:00', closed: false },
                    { day: 'Zondag', hours: '11:30 - 14:00 / 17:00 - 22:00', closed: false },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center py-2.5 border-b border-border last:border-0"
                    >
                      <span className="text-primary font-medium text-[15px] min-w-[90px]">{item.day}</span>
                      <span className={`hours-time text-right ${
                        item.closed
                          ? 'text-secondary'
                          : 'text-thawan-green font-medium'
                      }`}>
                        {item.hours}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-sm text-secondary">
                  Op officiële feestdagen zijn we open (behalve maandag en dinsdag).
                </p>
              </Card>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card padding="lg">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-thawan-green/10 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-thawan-green" />
                  </div>
                  <h2 className="text-xl font-semibold text-primary">
                    Contact & Locatie
                  </h2>
                </div>
                
                <div className="space-y-4">
                  <a
                    href="https://maps.google.com/?q=J.+Eggermontstraat+72,+9050+Ledeberg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-thawan-green/5 transition-colors"
                  >
                    <MapPin className="w-5 h-5 text-thawan-green flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-primary font-medium">J. Eggermontstraat 72</p>
                      <p className="text-secondary">9050 Ledeberg</p>
                    </div>
                  </a>

                  <a
                    href="tel:093240101"
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-thawan-green/5 transition-colors"
                  >
                    <Phone className="w-5 h-5 text-thawan-green flex-shrink-0" />
                    <div>
                      <p className="text-primary font-medium">09/324 01 01</p>
                      <p className="text-secondary text-sm">Bel voor bestellingen</p>
                    </div>
                  </a>

                  <a
                    href="mailto:mail@thawanthai.be"
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-thawan-green/5 transition-colors"
                  >
                    <Mail className="w-5 h-5 text-thawan-green flex-shrink-0" />
                    <div>
                      <p className="text-primary font-medium">mail@thawanthai.be</p>
                      <p className="text-secondary text-sm">E-mail ons</p>
                    </div>
                  </a>
                </div>

                <div className="mt-6 p-4 bg-thawan-yellow-soft rounded-xl border border-thawan-gold/20">
                  <p className="text-sm text-secondary">
                    <strong className="text-primary">Parkeren:</strong> Gemakkelijk stationeren voor de eigen witte garagepoort voorbij de uitgang in zijstraat. Parking nabij: nieuwe parkeertoren & kerkplein.
                  </p>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
              Klaar om te bestellen?
            </h2>
            <p className="text-lg text-secondary mb-8">
              Bekijk ons uitgebreide menu met meer dan 130 authentieke Thaise gerechten.
            </p>
            <Link href="/menu">
              <Button variant="primary" size="lg">
                Bekijk het volledige menu
                <ChevronRight className="w-5 h-5 ml-1" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Extra spacing for bottom nav */}
      <div className="h-28" />

      <Footer />
      <BottomNav />
      </main>
  );
}
