# Thawan Thai Take-Away - Deployment Guide

## Overzicht

Deze app is klaar voor productie deployment met:
- **Frontend**: Vercel (Next.js hosting)
- **Database**: Supabase (PostgreSQL)
- **Capaciteit**: Honderden bestellingen per maand

---

## Stap 1: Supabase Setup

### 1.1 Maak een Supabase Project

1. Ga naar [supabase.com](https://supabase.com) en maak een account
2. Klik op "New Project"
3. Kies een naam: `thawan-thai`
4. Kies een regio: `eu-west-1` (Frankfurt) voor België
5. Genereer een sterk database wachtwoord en bewaar dit

### 1.2 Voer de Database Migraties Uit

1. Ga naar **SQL Editor** in Supabase Dashboard
2. Kopieer en plak de inhoud van `supabase/migrations/001_initial_schema.sql`
3. Klik op "Run" om de tabellen te maken
4. Herhaal voor `supabase/migrations/002_seed_menu_data.sql`

### 1.3 Kopieer de API Keys

Ga naar **Settings > API** en noteer:
- `Project URL` (bijv. `https://xxxxx.supabase.co`)
- `anon public` key
- `service_role` key (GEHEIM - alleen voor server)

---

## Stap 2: GitHub Repository

### 2.1 Maak een nieuwe GitHub repo

```bash
cd thawan-thai
git init
git add .
git commit -m "Initial commit - Thawan Thai Take-Away"
git branch -M main
git remote add origin https://github.com/JOUW_USERNAME/thawan-thai.git
git push -u origin main
```

### 2.2 Voeg .gitignore toe (als nog niet aanwezig)

Zorg dat deze bestanden NIET in git komen:
- `.env.local`
- `node_modules/`
- `.next/`

---

## Stap 3: Vercel Deployment

### 3.1 Koppel aan Vercel

1. Ga naar [vercel.com](https://vercel.com) en log in met GitHub
2. Klik op "Add New Project"
3. Selecteer de `thawan-thai` repository
4. Vercel detecteert automatisch Next.js

### 3.2 Configureer Environment Variables

In Vercel Dashboard > Settings > Environment Variables:

| Key | Value | Environment |
|-----|-------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://xxxxx.supabase.co` | All |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJhbGciOi...` | All |
| `SUPABASE_SERVICE_ROLE_KEY` | `eyJhbGciOi...` | Production |
| `ADMIN_INITIAL_PASSWORD` | `NIEUW_STERK_WACHTWOORD` | Production |
| `NEXT_PUBLIC_APP_URL` | `https://thawanthai.vercel.app` | Production |

### 3.3 Deploy

1. Klik op "Deploy"
2. Wacht tot de build klaar is (~2-3 minuten)
3. Je app is nu live!

---

## Stap 4: Custom Domain (Optioneel)

### 4.1 Voeg je domein toe

1. In Vercel: Settings > Domains
2. Voeg toe: `thawanthai-take-away.be` (of ander domein)
3. Volg de DNS instructies

### 4.2 DNS Configuratie

Bij je domein registrar, voeg toe:
- **A Record**: `@` -> `76.76.21.21`
- **CNAME**: `www` -> `cname.vercel-dns.com`

---

## Stap 5: Importeer het Volledige Menu

Het seed bestand bevat een voorbeeld menu. Voor het volledige menu:

### Optie A: Via SQL (Aanbevolen)

1. Exporteer alle menu items uit `src/lib/data/menu.ts`
2. Converteer naar SQL INSERT statements
3. Voer uit in Supabase SQL Editor

### Optie B: Via Admin Panel

1. Log in op `/admin/login` met het nieuwe wachtwoord
2. Voeg handmatig items toe via Menu beheer

---

## Beheer & Monitoring

### Admin Panel

- **URL**: `https://jouw-domein.be/admin/login`
- **Wachtwoord**: Het wachtwoord dat je in ADMIN_INITIAL_PASSWORD hebt gezet

### Functies

| Functie | Beschrijving |
|---------|--------------|
| Bestellingen | Bekijk, beheer en update status |
| Menu Items | Toevoegen, bewerken, beschikbaarheid |
| Categorieën | Beheer menu categorieën |
| Tijdsloten | Configureer openingsuren |
| Popup Bericht | Homepage meldingen |
| Rapporten | PDF export van bestellingen |

### Supabase Dashboard

Monitor je database via het Supabase dashboard:
- Bekijk alle bestellingen in de `orders` tabel
- Check dagelijkse omzet via de `daily_sales` view
- Beheer gebruikers indien nodig

---

## Capaciteit & Schaling

### Huidige Setup Ondersteunt

- **Bestellingen**: 1000+ per maand
- **Menu Items**: Onbeperkt
- **Gelijktijdige Gebruikers**: 100+
- **Data Opslag**: 500MB (Supabase free tier)

### Wanneer Upgraden?

- Bij >10.000 bestellingen/maand: Upgrade Supabase plan
- Bij >100.000 bezoekers/maand: Overweeg Vercel Pro

---

## Troubleshooting

### "Supabase not configured"

- Check of alle environment variables correct zijn ingesteld
- Herstart de Vercel deployment na wijzigingen

### Bestellingen worden niet opgeslagen

- Controleer Supabase RLS policies
- Check browser console voor errors

### Admin login werkt niet

- Verifieer het ADMIN_INITIAL_PASSWORD
- Clear browser cache/localStorage

---

## Contact & Support

**Thawan Thai Take-Away**
- Adres: J. Eggermontstraat 72, 9050 Ledeberg
- Telefoon: 09/324 01 01
- Email: mail@thawanthai.be

---

## Technische Stack

- **Framework**: Next.js 16
- **Database**: Supabase (PostgreSQL)
- **Hosting**: Vercel
- **State Management**: Zustand
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion

