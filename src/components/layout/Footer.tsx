'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-thawan-green text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Restaurant Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-thawan-gold">
              Thawan Thai
            </h3>
            <p className="text-white/80 mb-4">
              Authentieke Thaise keuken met verse ingrediënten en traditionele
              recepten.
            </p>
            <div className="space-y-2">
              <a
                href="https://maps.google.com/?q=J.+Eggermontstraat+72,+9050+Ledeberg"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-white/80 hover:text-white transition-colors"
              >
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>J. Eggermontstraat 72, 9050 Ledeberg</span>
              </a>
              <a
                href="tel:093240101"
                className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
              >
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span>09/324 01 01</span>
              </a>
              <a
                href="mailto:mail@thawanthai.be"
                className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
              >
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span>mail@thawanthai.be</span>
              </a>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-thawan-gold flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Openingsuren
            </h3>
            <div className="space-y-1 text-white/80 text-sm">
              <div className="flex justify-between">
                <span>Maandag</span>
                <span>Gesloten</span>
              </div>
              <div className="flex justify-between">
                <span>Dinsdag</span>
                <span>Rustdag</span>
              </div>
              <div className="flex justify-between">
                <span>Woensdag</span>
                <span>17:00 - 22:00</span>
              </div>
              <div className="flex justify-between">
                <span>Donderdag</span>
                <span className="text-right">11:30-14:00 / 17:00-22:00</span>
              </div>
              <div className="flex justify-between">
                <span>Vrijdag</span>
                <span className="text-right">11:30-14:00 / 17:00-22:00</span>
              </div>
              <div className="flex justify-between">
                <span>Zaterdag</span>
                <span>17:00 - 22:00</span>
              </div>
              <div className="flex justify-between">
                <span>Zondag</span>
                <span className="text-right">11:30-14:00 / 17:00-22:00</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-thawan-gold">
              Snelle Links
            </h3>
            <nav className="space-y-2">
              <Link
                href="/menu"
                className="block text-white/80 hover:text-white transition-colors"
              >
                Bekijk Menu
              </Link>
              <Link
                href="/cart"
                className="block text-white/80 hover:text-white transition-colors"
              >
                Winkelmand
              </Link>
              <Link
                href="/contact"
                className="block text-white/80 hover:text-white transition-colors"
              >
                Contact
              </Link>
              <a
                href="https://www.thawanthai-take-away.be"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-white/80 hover:text-white transition-colors"
              >
                Allergenen Info
              </a>
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-white/60 text-sm">
            <p>
              {currentYear} Thawan Thai Take-Away. Alle rechten voorbehouden.
            </p>
            <p>
              Orchidee bv - BTW BE 0458.237.797
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

