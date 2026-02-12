1. PROJECT ARCHITECTURE (docs/ARCHITECTURE.md)
React
# Thawan Thai Webshop - Architecture Document## Project OverviewEen moderne, mobile-first PWA webshop voor Thawan Thai Take-Away waar klanten online kunnen bestellen en de eigenaar het menu kan beheren.## Tech Stack### Frontend- **Framework:** Next.js 15 (App Router)- **Language:** TypeScript (strict mode)- **Styling:** Tailwind CSS 4- **Animations:** Framer Motion- **Icons:** Lucide React- **State Management:** Zustand (winkelwagen)- **Form Handling:** React Hook Form + Zod### Backend- **Database:** Supabase (PostgreSQL)- **Authentication:** Supabase Auth- **Storage:** Supabase Storage (voor afbeeldingen)- **API:** Next.js API Routes + Supabase Client### Deployment- **Hosting:** Vercel- **PWA:** next-pwa## Project Structure
thawan-thai/
├── app/
│ ├── (public)/ # Publieke routes
│ │ ├── page.tsx # Landing page
│ │ ├── menu/
│ │ │ └── page.tsx # Menu overzicht
│ │ ├── cart/
│ │ │ └── page.tsx # Winkelwagen
│ │ └── checkout/
│ │ └── page.tsx # Afrekenen
│ ├── admin/ # Admin routes (protected)
│ │ ├── page.tsx # Dashboard
│ │ ├── menu/
│ │ │ └── page.tsx # Menu beheer
│ │ ├── orders/
│ │ │ └── page.tsx # Bestellingen
│ │ └── login/
│ │ └── page.tsx # Admin login
│ ├── api/ # API routes
│ │ ├── menu/
│ │ ├── orders/
│ │ └── categories/
│ ├── layout.tsx
│ └── globals.css
├── components/
│ ├── ui/ # Base UI components
│ │ ├── Button.tsx
│ │ ├── Card.tsx
│ │ ├── Input.tsx
│ │ └── ...
│ ├── layout/
│ │ ├── Header.tsx
│ │ ├── BottomNav.tsx
│ │ └── Footer.tsx
│ ├── menu/
│ │ ├── MenuCategory.tsx
│ │ ├── MenuItem.tsx
│ │ └── MenuSearch.tsx
│ ├── cart/
│ │ ├── CartItem.tsx
│ │ ├── CartSummary.tsx
│ │ └── CartButton.tsx
│ └── admin/
│ ├── MenuEditor.tsx
│ ├── OrderList.tsx
│ └── AdminNav.tsx
├── lib/
│ ├── supabase/
│ │ ├── client.ts
│ │ ├── server.ts
│ │ └── types.ts
│ ├── store/
│ │ └── cart.ts # Zustand store
│ └── utils/
│ ├── format.ts
│ └── validation.ts
├── hooks/
│ ├── useMenu.ts
│ ├── useCart.ts
│ └── useOrders.ts
├── types/
│ └── index.ts
├── docs/
│ ├── ARCHITECTURE.md
│ ├── DATA_MODEL.md
│ ├── DESIGN_SYSTEM.md
│ ├── MENU_DATA.md
│ └── PROMPTS.md
└── public/
├── manifest.json
└── icons/
## Key Features### Customer Features1. **Landing Page** - Hero, info, openingsuren2. **Menu Browsing** - Categorieën, zoeken, filteren3. **Winkelwagen** - Toevoegen, aanpassen, verwijderen4. **Checkout** - Contactgegevens, ophaaltijd kiezen5. **Bevestiging** - Order summary, instructies### Admin Features1. **Dashboard** - Overzicht bestellingen2. **Menu Beheer** - CRUD operaties voor items3. **Categorie Beheer** - Categorieën organiseren4. **Bestellingen** - Bekijken, status updaten## Data Flow
User -> Menu Page -> Add to Cart (Zustand) -> Checkout ->
-> Submit Order (Supabase) -> Confirmation
Admin -> Login (Supabase Auth) -> Dashboard ->
-> Manage Menu/Orders (Supabase)
2. DATA MODEL (docs/DATA_MODEL.md)
# Thawan Thai - Data Model## Database Schema (Supabase/PostgreSQL)### Tables#### `categories`| Column | Type | Constraints | Description ||--------|------|-------------|-------------|| id | uuid | PK, default uuid_generate_v4() | Unieke ID || name | text | NOT NULL | Categorie naam (NL) || name_thai | text | | Thaise naam (optioneel) || sort_order | integer | NOT NULL, default 0 | Volgorde in menu || is_active | boolean | NOT NULL, default true | Actief/zichtbaar || created_at | timestamptz | default now() | Aanmaakdatum || updated_at | timestamptz | default now() | Laatste update |#### `menu_items`| Column | Type | Constraints | Description ||--------|------|-------------|-------------|| id | uuid | PK, default uuid_generate_v4() | Unieke ID || category_id | uuid | FK -> categories.id | Categorie || number | text | | Menu nummer (bijv. "1", "x 1") || name | text | NOT NULL | Naam van gerecht || name_thai | text | | Thaise naam || description | text | | Beschrijving ingrediënten || price | decimal(10,2) | NOT NULL | Prijs in EUR || is_vegetarian | boolean | default false | Vegetarisch || is_spicy | boolean | default false | Pikant || spicy_level | integer | default 0 | Pikant niveau (0-3) || allergens | text[] | | Array van allergenen || is_available | boolean | default true | Beschikbaar || sort_order | integer | default 0 | Volgorde binnen categorie || image_url | text | | URL naar afbeelding || created_at | timestamptz | default now() | Aanmaakdatum || updated_at | timestamptz | default now() | Laatste update |#### `orders`| Column | Type | Constraints | Description ||--------|------|-------------|-------------|| id | uuid | PK, default uuid_generate_v4() | Unieke ID || order_number | text | UNIQUE, NOT NULL | Bestelnummer || customer_name | text | NOT NULL | Klantnaam || customer_phone | text | NOT NULL | Telefoonnummer || customer_email | text | | Email (optioneel) || pickup_time | timestamptz | NOT NULL | Gewenste ophaaltijd || notes | text | | Opmerkingen || subtotal | decimal(10,2) | NOT NULL | Subtotaal || total | decimal(10,2) | NOT NULL | Totaal || status | text | NOT NULL, default 'pending' | Status || payment_method | text | default 'cash' | Betaalmethode || created_at | timestamptz | default now() | Besteldatum || updated_at | timestamptz | default now() | Laatste update |**Status values:** `pending`, `confirmed`, `preparing`, `ready`, `completed`, `cancelled`#### `order_items`| Column | Type | Constraints | Description ||--------|------|-------------|-------------|| id | uuid | PK, default uuid_generate_v4() | Unieke ID || order_id | uuid | FK -> orders.id, ON DELETE CASCADE | Order || menu_item_id | uuid | FK -> menu_items.id | Menu item || quantity | integer | NOT NULL, default 1 | Aantal || unit_price | decimal(10,2) | NOT NULL | Prijs per stuk || total_price | decimal(10,2) | NOT NULL | Totaal || notes | text | | Speciale wensen || created_at | timestamptz | default now() | Aanmaakdatum |### IndexesCREATE INDEX idx_menu_items_category ON menu_items(category_id);CREATE INDEX idx_menu_items_available ON menu_items(is_available);CREATE INDEX idx_orders_status ON orders(status);CREATE INDEX idx_orders_pickup_time ON orders(pickup_time);CREATE INDEX idx_order_items_order ON order_items(order_id);### Row Level Security (RLS)-- Categories: Public read, admin writeALTER TABLE categories ENABLE ROW LEVEL SECURITY;CREATE POLICY "Public can read categories" ON categories FOR SELECT USING (true);CREATE POLICY "Admin can manage categories" ON categories FOR ALL USING (auth.role() = 'authenticated');-- Menu items: Public read, admin writeALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;CREATE POLICY "Public can read menu" ON menu_items FOR SELECT USING (true);CREATE POLICY "Admin can manage menu" ON menu_items FOR ALL USING (auth.role() = 'authenticated');-- Orders: Public insert, admin allALTER TABLE orders ENABLE ROW LEVEL SECURITY;CREATE POLICY "Public can create orders" ON orders FOR INSERT WITH CHECK (true);CREATE POLICY "Admin can manage orders" ON orders FOR ALL USING (auth.role() = 'authenticated');-- Order items: Same as ordersALTER TABLE order_items ENABLE ROW LEVEL SECURITY;CREATE POLICY "Public can create order items" ON order_items FOR INSERT WITH CHECK (true);CREATE POLICY "Admin can manage order items" ON order_items FOR ALL USING (auth.role() = 'authenticated');## TypeScript Types// types/index.tsexport interface Category {  id: string;  name: string;  name_thai?: string;  sort_order: number;  is_active: boolean;  created_at: string;  updated_at: string;}export interface MenuItem {  id: string;  category_id: string;  number?: string;  name: string;  name_thai?: string;  description?: string;  price: number;  is_vegetarian: boolean;  is_spicy: boolean;  spicy_level: number;  allergens: string[];  is_available: boolean;  sort_order: number;  image_url?: string;  created_at: string;  updated_at: string;  // Joined  category?: Category;}export interface Order {  id: string;  order_number: string;  customer_name: string;  customer_phone: string;  customer_email?: string;  pickup_time: string;  notes?: string;  subtotal: number;  total: number;  status: OrderStatus;  payment_method: PaymentMethod;  created_at: string;  updated_at: string;  // Joined  items?: OrderItem[];}export interface OrderItem {  id: string;  order_id: string;  menu_item_id: string;  quantity: number;  unit_price: number;  total_price: number;  notes?: string;  created_at: string;  // Joined  menu_item?: MenuItem;}export type OrderStatus =   | 'pending'   | 'confirmed'   | 'preparing'   | 'ready'   | 'completed'   | 'cancelled';export type PaymentMethod = 'cash' | 'card' | 'online';// Cart types (client-side)export interface CartItem {  menuItem: MenuItem;  quantity: number;  notes?: string;}export interface Cart {  items: CartItem[];  subtotal: number;  total: number;}
sql
CREATE INDEX idx_menu_items_category ON menu_items(category_id);
CREATE INDEX idx_menu_items_available ON menu_items(is_available);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_pickup_time ON orders(pickup_time);
CREATE INDEX idx_order_items_order ON order_items(order_id);
### Row Level Security (RLS)## Brand IdentityGebaseerd op de originele website van Thawan Thai, aangepast voor moderne mobile-first UX.### Color Palette| Token | Hex | Usage ||-------|-----|-------|| **Primary (Teal)** | `#1A5653` | Headers, primary actions || **Primary Dark** | `#0F3533` | Darker accents, hover states || **Accent (Gold)** | `#D4A84B` | Highlights, prices, CTAs || **Accent Light** | `#E8C97D` | Subtle gold accents || **Background** | `#FAFAF8` | Page background || **Surface** | `#FFFFFF` | Cards, inputs || **Text Primary** | `#1A1A1A` | Main text || **Text Secondary** | `#666666` | Captions, descriptions || **Border** | `#E8E8E5` | Dividers, card borders || **Success** | `#22C55E` | Confirmations || **Error** | `#EF4444` | Errors |### Tailwind Config Extension// tailwind.config.ts{  theme: {    extend: {      colors: {        brand: {          teal: '#1A5653',          'teal-dark': '#0F3533',          gold: '#D4A84B',          'gold-light': '#E8C97D',        },        background: '#FAFAF8',        surface: '#FFFFFF',        primary: '#1A1A1A',        secondary: '#666666',        border: '#E8E8E5',      },    },  },}### Typography- **Font Family:** Inter (primary), system fonts fallback- **Headings:** Semi-bold (600), teal color- **Body:** Regular (400), 17px base- **Prices:** Semi-bold, gold color### Design Principles1. **Mobile-First** - Ontwerp voor telefoon, schaal op voor tablet/desktop2. **Thaise Elegantie** - Subtiele gouden accenten, clean lines3. **Duidelijke Hierarchie** - Menu nummers, namen, prijzen duidelijk zichtbaar4. **Touch-Friendly** - Minimum 44px touch targets5. **Snelle Scanning** - Categorieën, zoekfunctie, duidelijke structuur### Component Styling#### Cards (Menu Items)<div className="bg-surface rounded-2xl border border-border p-4 shadow-sm">  {/* Content */}</div>#### Primary Button<button className="bg-brand-teal text-white rounded-xl px-6 py-3 font-medium   hover:bg-brand-teal-dark active:scale-[0.98] transition-all">  Toevoegen</button>#### Gold Accent Button<button className="bg-brand-gold text-white rounded-xl px-6 py-3 font-medium   hover:bg-brand-gold-light active:scale-[0.98] transition-all">  Bestellen</button>#### Price Display<span className="text-brand-gold font-semibold text-lg">  € 17,95</span>### Spacing- Page padding: `px-4` (16px)- Section spacing: `space-y-6` (24px)- Card padding: `p-4` (16px)- Item gaps: `gap-3` (12px)### Border Radius- Cards: `rounded-2xl` (16px)- Buttons: `rounded-xl` (12px)- Inputs: `rounded-xl` (12px)- Pills/Badges: `rounded-full`### Shadowsshadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05)shadow-card: 0 2px 8px rgba(0, 0, 0, 0.06)shadow-elevated: 0 4px 16px rgba(0, 0, 0, 0.1)
sql
-- Categories: Public read, admin write
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Admin can manage categories" ON categories FOR ALL USING (auth.role() = 'authenticated');
-- Menu items: Public read, admin write
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read menu" ON menu_items FOR SELECT USING (true);
CREATE POLICY "Admin can manage menu" ON menu_items FOR ALL USING (auth.role() = 'authenticated');
-- Orders: Public insert, admin all
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can create orders" ON orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin can manage orders" ON orders FOR ALL USING (auth.role() = 'authenticated');
-- Order items: Same as orders
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can create order items" ON order_items FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin can manage order items" ON order_items FOR ALL USING (auth.role() = 'authenticated');
## TypeScript Types// types/index.tsexport interface Category {  id: string;  name: string;  name_thai?: string;  sort_order: number;  is_active: boolean;  created_at: string;  updated_at: string;}export interface MenuItem {  id: string;  category_id: string;  number?: string;  name: string;  name_thai?: string;  description?: string;  price: number;  is_vegetarian: boolean;  is_spicy: boolean;  spicy_level: number;  allergens: string[];  is_available: boolean;  sort_order: number;  image_url?: string;  created_at: string;  updated_at: string;  // Joined  category?: Category;}export interface Order {  id: string;  order_number: string;  customer_name: string;  customer_phone: string;  customer_email?: string;  pickup_time: string;  notes?: string;  subtotal: number;  total: number;  status: OrderStatus;  payment_method: PaymentMethod;  created_at: string;  updated_at: string;  // Joined  items?: OrderItem[];}export interface OrderItem {  id: string;  order_id: string;  menu_item_id: string;  quantity: number;  unit_price: number;  total_price: number;  notes?: string;  created_at: string;  // Joined  menu_item?: MenuItem;}export type OrderStatus =   | 'pending'   | 'confirmed'   | 'preparing'   | 'ready'   | 'completed'   | 'cancelled';export type PaymentMethod = 'cash' | 'card' | 'online';// Cart types (client-side)export interface CartItem {  menuItem: MenuItem;  quantity: number;  notes?: string;}export interface Cart {  items: CartItem[];  subtotal: number;  total: number;}------------|--------------|-------|| 7 | Thaise salade | Yam woon sen | Pittig glasnoedelgerecht met fijngehakt gebakken varkensvlees en o.a. scampi, sjalot, koriander, verse chili's en pinda's | € 16,95 || 8 | Thaise rundvleessalade | Yam nua | Pittig gerecht van fijngesneden gegrild rundvlees, exotische kruiden, citroenkruid, koriander, sjalot, verse chili's, pinda's met sla en tomaat | € 17,95 || 9 | Thaise zeevruchtensalade | Yam thalé | Pittige zeevruchtensalade met glasnoedels, sjalot, koriander, limoen, chili's en pinda's | € 19,95 || 10 | Laab | lap kai | Pittig gerecht op basis van fijngehakt gebakken kip, chili, limoen, koriander, pijpajuin, sjalot, munt en Thaise kruiden | € 17,95 || 11 | Laab | lap pet | Pittig gerecht op basis van fijngehakt gebakken eendenborstfilet, chili, limoen, koriander, pijpajuin, sjalot, munt en Thaise kruiden | € 19,95 |### Soepen| Nr | Naam | Thaise Naam | Beschrijving | Prijs ||----|------|-------------|--------------|-------|| 12 | Klare soep Thawan | | Milde, heldere groentesoep met kipfiletsneetjes en glasnoedels | € 8,95 || 13 | Klare soep | Kiaw nam | Milde, heldere groentesoep met ravioli en wontonblaadjes gevuld met vleesgehaktmengeling | € 8,95 || 14 | Kokos-limoensoep | Tom kha kai | Romige soep met kipfiletstukjes, klaargemaakt met kokosmelk, galanga, gember, koriander, limoen, champignons en tomaat | € 8,95 || 15 | Pikante soep | Tom yam kai | Pikantzure kippensoep met o.a. citroenkruid, chili's, galanga, gember, citroengras, tomaat en champignons | € 8,95 || 16 | Pikante soep | Tom yam koong | Pikant-zure scampisoep met o.a citroenkruid, chili's, galanga, koriander, gember, citroengras, tomaat en champignons | € 9,95 || 17 | Rijstsoep | Kaw tom kai | Milde, heldere rijstsoep met stukjes kipfilet en groenten, op smaak gebracht met Thaise kruiden | € 8,95 |### Noedelsoepen| Nr | Naam | Thaise Naam | Beschrijving | Prijs ||----|------|-------------|--------------|-------|| 18 | Zachte noedelsoep | Khoetiow nam kai | Milde noedelsoep met reepjes kipfilet en Thaise kruiden | € 10,95 || 19 | Pikante noedelsoep | Khoetiow tom yam kai | Pikante noedelsoep met reepjes kipfilet en Thaise kruiden | € 10,95 |### Eénpansgerechten (rijst)| Nr | Naam | Thaise Naam | Beschrijving | Prijs ||----|------|-------------|--------------|-------|| 20 | Gebakken rijst | Khao pad kai | Roergebakken rijst met kipfilet, fijne groentjes en ei | € 15,95 || 21 | Gebakken rijst | Khao pad moe | Roergebakken rijst met varkensfilet, fijne groentjes en ei | € 15,95 || 22 | Gebakken rijst | Khao pad koeng | Roergebakken rijst met scampi's, fijne groentjes en ei | € 17,95 |### Vegetarische menu's (met rijst)| Nr | Naam | Thaise Naam | Beschrijving | Prijs ||----|------|-------------|--------------|-------|| 114 | Seitan tod kratiém prick Thai | | Fijngesneden gebakken seitan bereid met knoflook en zwarte peper, bestrooid met sesamzaadjes, verse koriander; met groentegarnituur | € 17,95 || 115 | Pad priawaan tahu | | Tofu bereid in een fijne zoetzure saus met o.a. ananas, tomaat, babymais en seizoensgroenten | € 17,95 || 116 | Tahu pad namman hid | | Tofu in een zachte, shiitakespaddenstoelensaus met een rijke seizoensgroentemix | € 17,95 || 117 | Quorn pad king | | Gebakken quornschijfjes met verse snippers van jonge gember en een rijke groentemix | € 17,95 || 118 | Tahu pad mamoeang himaphan | | Gebakken tofu met o.a. cashewnoten, ananas en een rijke groentemix | € 17,95 || 119 | Quorn pad woonsen | | Gebakken quornfiletsneetjes met o.a. vermicelli, Chinese kool, ui, paprika, selder en ei, bereid met sojasaus | € 17,95 || 120 | Hanglé tahu | | Gebakken tofu in een saus op basis van massala curry en tamarindesap met o.a. ui, verse gember en look | € 17,95 || 121 | Tahu pad pong kerry | | Tofu bereid in een zachte gele cocoscurrysaus met o.a. ui, selder, paprika en prei | € 17,95 || 122 | Khaeng karri tahu | | Gebakken tofu bereid in een kruidige gele currysaus op basis van kokosmelk met o.a. aardappelen, ui en paprika | € 17,95 || 123 | Massaman seitan | | Gebakken seitan in een lichtzure saus op basis van cocosmassamancurry en tamarindesap met o.a. aardappelen, paprika, ui en pindanootjes | € 17,95 || 124 | Khaeng kua sapalot tofu | | Tofu in een lichtpikante rode coccoscurrysaus, met o.a ananas, kerstomaatjes, paprika en zoete Thaise basilicum | € 17,95 || 125 | Panaeng tahu (pindasaussmaak) | | Tofu bereid in een vaste rode panaengcurrysaus, met o.a bamboe en limoenblad-&chilisnippers | € 17,95 || 126 | Khaeng khiawan seitan | | Seitan in een saus op basis van groene curry met o.a. kokosmelk, bamboe, Thaise aubergines, paprika en zoete Thaise basilicum | € 17,95 || 127 | Khaeng tahu | | Gebakken tofu in een saus op basis van rode curry en kokosmelk, met o.a. bamboe, paprika, Thaise aubergines en zoete basilicum | € 17,95 || 128 | Tahu pad prick khaeng (zonder kokosmelk) | | Tofu in een rode curry- & chilisaus met een rijke seizoensgroentemix | € 17,95 || 129 | Seitan pad prick | | Gebakken seitan in een pikante saus op basis van chili's en zoete basilicum, met een rijke groentemix | € 17,95 || 130 | Seitan phad krapraow | | Fijngehakte seitan bereid met basilicum sanctum, verse chili, ui, look, en spiegelei | € 17,95 |### Extra's| Nr | Naam | Beschrijving | Prijs ||----|------|--------------|-------|| x 1 | Extra portie gestoomde rijst | Extra portie gestoomde Thaise Jasmijnrijst (500cc) bij een hoofdgerecht | € 3,95 || x 2 | Extra portie gebakken rijst met fijne groentjes (en ei) | Gebakken rijst met fijne groentjes, ei en Thaise kruiden | € 6,95 || x 3 | Extra portie gebakken Thaise noedels (met ei) | Gewokte Thaise noedels (platte witte rijstnoedels), op smaak gebracht met kruiden, prei en selder | € 8,95 || x 4 | Extra portie gewokte seizoensgroenten | Flinke portie gewokte seizoensgroenten (in een zachte sojasaus) | € 9,95 || x 5 | Volle zilvervliesrijst i.p.v witte rijst | Vervanging van de witte gestoomde rijst door gestoomde bruine Thaise zilvervliesrijst | +€ 2,95 || x 6 | Gebakken rijst i.p.v. gestoomde witte rijst | Gebakken rijst met groentemix en ei ter vervanging van de gestoomde witte rijst bij de hoofdgerechten | +€ 3,95 || x 7 | Gebakken noedels i.p.v. gestoomde witte rijst | Gebakken noedels met ei en kruiden ter vervanging van de gestoomde witte rijst bij de hoofdgerechten | +€ 4,95 || x 8 | Zakje verse kroepoek | Zakje zelfgemaakte krokante kroepoekchips (mild & pikant), bevat garnaal | € 3,95 || x 9 | Extra potje dipsaus | Een bijkomend potje dipsaus (pinda, Thawan of chili) | € 2,50 |### Dranken| Naam | Beschrijving | Prijs ||------|--------------|-------|| Water | Plat / bruisend | € 1,90 || Frisdrank | Gekoelde blikjes (Cola zero, Sprite, Fanta, Ice Tea, Gini, Schweppes) | € 2,20 || Kokosnootsap / Thaise drank | | € 2,50 || Bier Jupiler | Blikje | € 1,90 || Singha | Zacht Thais bier, 33cl | € 2,90 || Chang | Pittig Thais bier, 33cl | € 2,90 |### Quick Thai Lunch| Naam | Beschrijving | Prijs ||------|--------------|-------|| Quick Thai Lunch | Over de middag op weekdagen (uitgezonderd feestdagen) - dagschotel | € 13,90 |---**Opmerking:** Dit is een gedeeltelijke extractie. De volledige website bevat 130+ menu items. De complete data moet worden geïmporteerd via een seed script.
---## 3. DESIGN SYSTEM (`docs/DESIGN_SYSTEM.md`)# Thawan Thai - Design System## Brand IdentityGebaseerd op de originele website van Thawan Thai, aangepast voor moderne mobile-first UX.### Color Palette| Token | Hex | Usage ||-------|-----|-------|| **Primary (Teal)** | `#1A5653` | Headers, primary actions || **Primary Dark** | `#0F3533` | Darker accents, hover states || **Accent (Gold)** | `#D4A84B` | Highlights, prices, CTAs || **Accent Light** | `#E8C97D` | Subtle gold accents || **Background** | `#FAFAF8` | Page background || **Surface** | `#FFFFFF` | Cards, inputs || **Text Primary** | `#1A1A1A` | Main text || **Text Secondary** | `#666666` | Captions, descriptions || **Border** | `#E8E8E5` | Dividers, card borders || **Success** | `#22C55E` | Confirmations || **Error** | `#EF4444` | Errors |### Tailwind Config Extension// tailwind.config.ts{  theme: {    extend: {      colors: {        brand: {          teal: '#1A5653',          'teal-dark': '#0F3533',          gold: '#D4A84B',          'gold-light': '#E8C97D',        },        background: '#FAFAF8',        surface: '#FFFFFF',        primary: '#1A1A1A',        secondary: '#666666',        border: '#E8E8E5',      },    },  },}```### Typography- **Font Family:** Inter (primary), system fonts fallback- **Headings:** Semi-bold (600), teal color- **Body:** Regular (400), 17px base- **Prices:** Semi-bold, gold color### Design Principles1. **Mobile-First** - Ontwerp voor telefoon, schaal op voor tablet/desktop2. **Thaise Elegantie** - Subtiele gouden accenten, clean lines3. **Duidelijke Hierarchie** - Menu nummers, namen, prijzen duidelijk zichtbaar4. **Touch-Friendly** - Minimum 44px touch targets5. **Snelle Scanning** - Categorieën, zoekfunctie, duidelijke structuur### Component Styling#### Cards (Menu Items)<div className="bg-surface rounded-2xl border border-border p-4 shadow-sm">  {/* Content */}</div>
Primary Button
<button className="bg-brand-teal text-white rounded-xl px-6 py-3 font-medium   hover:bg-brand-teal-dark active:scale-[0.98] transition-all">  Toevoegen</button>
Gold Accent Button
<button className="bg-brand-gold text-white rounded-xl px-6 py-3 font-medium   hover:bg-brand-gold-light active:scale-[0.98] transition-all">  Bestellen</button>
Price Display
<span className="text-brand-gold font-semibold text-lg">  € 17,95</span>
Spacing
Page padding: px-4 (16px)
Section spacing: space-y-6 (24px)
Card padding: p-4 (16px)
Item gaps: gap-3 (12px)
Border Radius
Cards: rounded-2xl (16px)
Buttons: rounded-xl (12px)
Inputs: rounded-xl (12px)
Pills/Badges: rounded-full
Shadows
shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05)shadow-card: 0 2px 8px rgba(0, 0, 0, 0.06)shadow-elevated: 0 4px 16px rgba(0, 0, 0, 0.1)
---## 4. COMPLETE MENU DATA (`docs/MENU_DATA.md`)# Thawan Thai - Complete Menu DataDit document bevat het EXACTE menu van de bronwebsite voor import in de database.## Categorieën1. Voorgerechten2. Thaise salades3. Soepen4. Noedelsoepen5. Eénpansgerechten (rijst)6. Noedelgerechten7. Kip (met rijst)8. Varkensvlees (met rijst)9. Rundvlees (met rijst)10. Eend (met rijst)11. Scampi's (met rijst)12. Vis (met rijst)13. Zeevruchten (met rijst)14. Curry's (met rijst)15. Vegetarische noedelgerechten16. Vegetarische menu's (met rijst)17. Extra's18. Dranken## Menu Items### Voorgerechten| Nr | Naam | Thaise Naam | Beschrijving | Prijs ||----|------|-------------|--------------|-------|| 1 | Kipsaté | saté kai (4 stuks) | Kippenhaassaté gemarineerd in Thaise kruiden, met rauwe groentegarnituur en een apart pindasausje | € 9,95 || 2 | Dim sum | (4 stuks) | Gefrituurde vidé van wontondeeg gevuld met een mengeling van gehakt en Thaise kruiden plus een apart Thawan-dipsausje | € 9,95 || 3 | Po pear | (4 stuks) | Loempia (springrol) gevuld met o.a. vleesgehakt, glasnoedels en een groentemix, plus een apart Thawan-dipsausje | € 9,95 || 4 | Scampi | koeng hom pha (5 stuks) | Gepaneerde scampi plus een apart Thawan-dipsausje | € 9,95 || 5 | Assortiment | Thawan luommi (3 x 2 stuks) | Assortiment saté kai, po pear en koeng hom pha, met 2 Thawan-dipsausjes | € 13,95 || 6 | Viskoekje | pla thod man (4 stuks) | Viskoekje bereid met rode curry, pijpajuin en Thaise kruiden plus een apart pikant chilidipsausje | € 9,95 |### Thaise salades| Nr | Naam | Thaise Naam | Beschrijving | Prijs ||----|------|-------------|--------------|-------|| 7 | Thaise salade | Yam woon sen | Pittig glasnoedelgerecht met fijngehakt gebakken varkensvlees en o.a. scampi, sjalot, koriander, verse chili's en pinda's | € 16,95 || 8 | Thaise rundvleessalade | Yam nua | Pittig gerecht van fijngesneden gegrild rundvlees, exotische kruiden, citroenkruid, koriander, sjalot, verse chili's, pinda's met sla en tomaat | € 17,95 || 9 | Thaise zeevruchtensalade | Yam thalé | Pittige zeevruchtensalade met glasnoedels, sjalot, koriander, limoen, chili's en pinda's | € 19,95 || 10 | Laab | lap kai | Pittig gerecht op basis van fijngehakt gebakken kip, chili, limoen, koriander, pijpajuin, sjalot, munt en Thaise kruiden | € 17,95 || 11 | Laab | lap pet | Pittig gerecht op basis van fijngehakt gebakken eendenborstfilet, chili, limoen, koriander, pijpajuin, sjalot, munt en Thaise kruiden | € 19,95 |### Soepen| Nr | Naam | Thaise Naam | Beschrijving | Prijs ||----|------|-------------|--------------|-------|| 12 | Klare soep Thawan | | Milde, heldere groentesoep met kipfiletsneetjes en glasnoedels | € 8,95 || 13 | Klare soep | Kiaw nam | Milde, heldere groentesoep met ravioli en wontonblaadjes gevuld met vleesgehaktmengeling | € 8,95 || 14 | Kokos-limoensoep | Tom kha kai | Romige soep met kipfiletstukjes, klaargemaakt met kokosmelk, galanga, gember, koriander, limoen, champignons en tomaat | € 8,95 || 15 | Pikante soep | Tom yam kai | Pikantzure kippensoep met o.a. citroenkruid, chili's, galanga, gember, citroengras, tomaat en champignons | € 8,95 || 16 | Pikante soep | Tom yam koong | Pikant-zure scampisoep met o.a citroenkruid, chili's, galanga, koriander, gember, citroengras, tomaat en champignons | € 9,95 || 17 | Rijstsoep | Kaw tom kai | Milde, heldere rijstsoep met stukjes kipfilet en groenten, op smaak gebracht met Thaise kruiden | € 8,95 |### Noedelsoepen| Nr | Naam | Thaise Naam | Beschrijving | Prijs ||----|------|-------------|--------------|-------|| 18 | Zachte noedelsoep | Khoetiow nam kai | Milde noedelsoep met reepjes kipfilet en Thaise kruiden | € 10,95 || 19 | Pikante noedelsoep | Khoetiow tom yam kai | Pikante noedelsoep met reepjes kipfilet en Thaise kruiden | € 10,95 |### Eénpansgerechten (rijst)| Nr | Naam | Thaise Naam | Beschrijving | Prijs ||----|------|-------------|--------------|-------|| 20 | Gebakken rijst | Khao pad kai | Roergebakken rijst met kipfilet, fijne groentjes en ei | € 15,95 || 21 | Gebakken rijst | Khao pad moe | Roergebakken rijst met varkensfilet, fijne groentjes en ei | € 15,95 || 22 | Gebakken rijst | Khao pad koeng | Roergebakken rijst met scampi's, fijne groentjes en ei | € 17,95 |### Vegetarische menu's (met rijst)| Nr | Naam | Thaise Naam | Beschrijving | Prijs ||----|------|-------------|--------------|-------|| 114 | Seitan tod kratiém prick Thai | | Fijngesneden gebakken seitan bereid met knoflook en zwarte peper, bestrooid met sesamzaadjes, verse koriander; met groentegarnituur | € 17,95 || 115 | Pad priawaan tahu | | Tofu bereid in een fijne zoetzure saus met o.a. ananas, tomaat, babymais en seizoensgroenten | € 17,95 || 116 | Tahu pad namman hid | | Tofu in een zachte, shiitakespaddenstoelensaus met een rijke seizoensgroentemix | € 17,95 || 117 | Quorn pad king | | Gebakken quornschijfjes met verse snippers van jonge gember en een rijke groentemix | € 17,95 || 118 | Tahu pad mamoeang himaphan | | Gebakken tofu met o.a. cashewnoten, ananas en een rijke groentemix | € 17,95 || 119 | Quorn pad woonsen | | Gebakken quornfiletsneetjes met o.a. vermicelli, Chinese kool, ui, paprika, selder en ei, bereid met sojasaus | € 17,95 || 120 | Hanglé tahu | | Gebakken tofu in een saus op basis van massala curry en tamarindesap met o.a. ui, verse gember en look | € 17,95 || 121 | Tahu pad pong kerry | | Tofu bereid in een zachte gele cocoscurrysaus met o.a. ui, selder, paprika en prei | € 17,95 || 122 | Khaeng karri tahu | | Gebakken tofu bereid in een kruidige gele currysaus op basis van kokosmelk met o.a. aardappelen, ui en paprika | € 17,95 || 123 | Massaman seitan | | Gebakken seitan in een lichtzure saus op basis van cocosmassamancurry en tamarindesap met o.a. aardappelen, paprika, ui en pindanootjes | € 17,95 || 124 | Khaeng kua sapalot tofu | | Tofu in een lichtpikante rode coccoscurrysaus, met o.a ananas, kerstomaatjes, paprika en zoete Thaise basilicum | € 17,95 || 125 | Panaeng tahu (pindasaussmaak) | | Tofu bereid in een vaste rode panaengcurrysaus, met o.a bamboe en limoenblad-&chilisnippers | € 17,95 || 126 | Khaeng khiawan seitan | | Seitan in een saus op basis van groene curry met o.a. kokosmelk, bamboe, Thaise aubergines, paprika en zoete Thaise basilicum | € 17,95 || 127 | Khaeng tahu | | Gebakken tofu in een saus op basis van rode curry en kokosmelk, met o.a. bamboe, paprika, Thaise aubergines en zoete basilicum | € 17,95 || 128 | Tahu pad prick khaeng (zonder kokosmelk) | | Tofu in een rode curry- & chilisaus met een rijke seizoensgroentemix | € 17,95 || 129 | Seitan pad prick | | Gebakken seitan in een pikante saus op basis van chili's en zoete basilicum, met een rijke groentemix | € 17,95 || 130 | Seitan phad krapraow | | Fijngehakte seitan bereid met basilicum sanctum, verse chili, ui, look, en spiegelei | € 17,95 |### Extra's| Nr | Naam | Beschrijving | Prijs ||----|------|--------------|-------|| x 1 | Extra portie gestoomde rijst | Extra portie gestoomde Thaise Jasmijnrijst (500cc) bij een hoofdgerecht | € 3,95 || x 2 | Extra portie gebakken rijst met fijne groentjes (en ei) | Gebakken rijst met fijne groentjes, ei en Thaise kruiden | € 6,95 || x 3 | Extra portie gebakken Thaise noedels (met ei) | Gewokte Thaise noedels (platte witte rijstnoedels), op smaak gebracht met kruiden, prei en selder | € 8,95 || x 4 | Extra portie gewokte seizoensgroenten | Flinke portie gewokte seizoensgroenten (in een zachte sojasaus) | € 9,95 || x 5 | Volle zilvervliesrijst i.p.v witte rijst | Vervanging van de witte gestoomde rijst door gestoomde bruine Thaise zilvervliesrijst | +€ 2,95 || x 6 | Gebakken rijst i.p.v. gestoomde witte rijst | Gebakken rijst met groentemix en ei ter vervanging van de gestoomde witte rijst bij de hoofdgerechten | +€ 3,95 || x 7 | Gebakken noedels i.p.v. gestoomde witte rijst | Gebakken noedels met ei en kruiden ter vervanging van de gestoomde witte rijst bij de hoofdgerechten | +€ 4,95 || x 8 | Zakje verse kroepoek | Zakje zelfgemaakte krokante kroepoekchips (mild & pikant), bevat garnaal | € 3,95 || x 9 | Extra potje dipsaus | Een bijkomend potje dipsaus (pinda, Thawan of chili) | € 2,50 |### Dranken| Naam | Beschrijving | Prijs ||------|--------------|-------|| Water | Plat / bruisend | € 1,90 || Frisdrank | Gekoelde blikjes (Cola zero, Sprite, Fanta, Ice Tea, Gini, Schweppes) | € 2,20 || Kokosnootsap / Thaise drank | | € 2,50 || Bier Jupiler | Blikje | € 1,90 || Singha | Zacht Thais bier, 33cl | € 2,90 || Chang | Pittig Thais bier, 33cl | € 2,90 |### Quick Thai Lunch| Naam | Beschrijving | Prijs ||------|--------------|-------|| Quick Thai Lunch | Over de middag op weekdagen (uitgezonderd feestdagen) - dagschotel | € 13,90 |---**Opmerking:** Dit is een gedeeltelijke extractie. De volledige website bevat 130+ menu items. De complete data moet worden geïmporteerd via een seed script.
5. PROJECT PROMPTS & CONTEXT (docs/PROMPTS.md)
# Thawan Thai - Development Prompts & Context## Project ContextDit is een PWA webshop voor Thawan Thai Take-Away, een Thais restaurant in Ledeberg, België.### Key Requirements- **Mobile-first** PWA design- **Exact menu** van bronwebsite (130+ items)- **Admin panel** voor menu beheer- **Online bestellen** met ophalen in de zaak- **Nederlandse** interface### Tech Stack- Next.js 15 (App Router)- TypeScript (strict)- Tailwind CSS- Supabase (database + auth)- Framer Motion- Zustand (cart state)### Design Guidelines- Brand colors: Teal (#1A5653), Gold (#D4A84B)- Clean, minimal iOS-style interface- No emojis, only Lucide icons- Touch-friendly (44px minimum targets)- Smooth animations with Framer Motion---## Development Prompts### Phase 1: Project Setup (rounded-2xl)- Buttons: 12px (rounded-xl)- Inputs: 12px (rounded-xl)## Coding Guidelines### Components- Use functional components with TypeScript- Named exports only- Props interface above component- Use Framer Motion for animations### Styling- Tailwind CSS only, no inline styles- Mobile-first responsive design- Use design system colors via Tailwind config### State Management- Zustand for cart state- React Query/SWR for server state- Local state for UI-only state### File Structure
Maak een nieuwe Next.js 15 app met TypeScript, Tailwind CSS, en de volgende structuur:
App Router met (public) en admin route groups
Supabase client setup
Tailwind config met brand colors
PWA manifest en service worker
Base UI components (Button, Card, Input)
Volg de ARCHITECTURE.md en DESIGN_SYSTEM.md documenten.
### Phase 2: Database Setupre- No hardcoded colors (use design tokens)- No class components- No any types- No console.logs in production## Do's- Use Lucide icons- Add loading states- Handle errors gracefully- Test on mobile first- Use semantic HTML- Add proper TypeScript types## Language- UI text: Dutch (Nederlands)- Code comments: Dutch or English- Variable names: English
Maak de Supabase database schema aan volgens DATA_MODEL.md:
Categories table met RLS
Menu items table met RLS
Orders en order_items tables met RLS
Seed script met alle menu data uit MENU_DATA.md
Zorg voor TypeScript types die matchen met het schema.
### Phase 3: Public Pages
Bouw de publieke pagina's:
Landing Page (/)
Hero sectie met restaurant info
Openingsuren
Adres en contact
CTA naar menu
Menu Page (/menu)
Categorieën sidebar/tabs
Zoekfunctie
Menu items grid/list
Toevoegen aan winkelwagen
Cart Page (/cart)
Winkelwagen items
Aantal aanpassen
Totaal berekening
Doorgaan naar checkout
Checkout Page (/checkout)
Klantgegevens formulier
Ophaaltijd selectie
Order bevestiging
Gebruik Framer Motion voor page transitions en item animations.
### Phase 4: Admin Panel
Bouw het admin panel:
Login Page (/admin/login)
Supabase Auth login
Protected routes
Dashboard (/admin)
Overzicht bestellingen
Snelle statistieken
Menu Beheer (/admin/menu)
Lijst van alle items
Toevoegen nieuw item
Bewerken bestaand item
Verwijderen item
Categorieën beheren
Bestellingen (/admin/orders)
Lijst van bestellingen
Status updaten
Details bekijken
Zorg voor proper error handling en loading states.
### Phase 5: Polish & PWA
Finaliseer de app:
PWA Features
Offline support
Install prompt
Push notifications (optioneel)
Performance
Image optimization
Code splitting
Caching strategies
Testing
Mobile device testing
Cross-browser testing
Accessibility audit
Deployment
Vercel setup
Environment variables
Domain configuratie
---## Communication Guidelines### Wanneer je code schrijft:- Volg altijd de DESIGN_SYSTEM.md voor styling- Gebruik TypeScript strict mode- Implementeer proper error handling- Voeg loading states toe- Test op mobile viewport eerst### Wanneer je vragen hebt:- Check eerst de docs (ARCHITECTURE, DATA_MODEL, DESIGN_SYSTEM)- Vraag specifiek over onduidelijkheden- Geef context over wat je probeert te bereiken### Code Style:- Functional components met hooks- Named exports voor components- Beschrijvende variabele namen (Nederlands mag)- Comments in Nederlands voor business logic
6. CURSORRULES FILE (.cursorrules)
# Thawan Thai Webshop - Cursor Rules## Project OverviewPWA webshop voor Thawan Thai Take-Away restaurant. Mobile-first, Next.js 15, TypeScript, Supabase.## Tech Stack- Next.js 15 (App Router)- TypeScript (strict mode)- Tailwind CSS- Supabase (PostgreSQL + Auth)- Framer Motion- Zustand (state management)- Lucide React (icons)## Design System### Colors- Brand Teal: #1A5653- Brand Teal Dark: #0F3533- Brand Gold: #D4A84B- Background: #FAFAF8- Surface: #FFFFFF- Text Primary: #1A1A1A- Text Secondary: #666666- Border: #E8E8E5### Typography- Font: Inter- Headings: Semi-bold (600)- Body: Regular (400), 17px- Captions: 13px### Spacing- Page padding: 16px (px-4)- Section spacing: 24px (space-y-6)- Card padding: 16px (p-4)### Border Radius- Cards: 16px (rounded-2xl)- Buttons: 12px (rounded-xl)- Inputs: 12px (rounded-xl)## Coding Guidelines### Components- Use functional components with TypeScript- Named exports only- Props interface above component- Use Framer Motion for animations### Styling- Tailwind CSS only, no inline styles- Mobile-first responsive design- Use design system colors via Tailwind config### State Management- Zustand for cart state- React Query/SWR for server state- Local state for UI-only state### File Structure
components/
ui/ # Base UI components
layout/ # Layout components
menu/ # Menu-specific components
cart/ # Cart components
admin/ # Admin components
## Don'ts- No emojis anywhere- No hardcoded colors (use design tokens)- No class components- No any types- No console.logs in production## Do's- Use Lucide icons- Add loading states- Handle errors gracefully- Test on mobile first- Use semantic HTML- Add proper TypeScript types## Language- UI text: Dutch (Nederlands)- Code comments: Dutch or English- Variable names: English
