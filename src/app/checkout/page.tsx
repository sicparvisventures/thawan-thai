'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Clock, User, Phone, Mail, MessageSquare, CheckCircle2 } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { useCartStore } from '@/lib/store/cart';
import { useAdminStore } from '@/lib/store/admin';
import { formatPrice } from '@/lib/utils/format';

// Form validation schema
const checkoutSchema = z.object({
  name: z.string().min(2, 'Naam is verplicht'),
  phone: z.string().min(9, 'Geldig telefoonnummer is verplicht'),
  email: z.string().email('Geldig e-mailadres is verplicht').optional().or(z.literal('')),
  pickupTime: z.string().min(1, 'Kies een ophaaltijd'),
  notes: z.string().optional(),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;


export default function CheckoutPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [orderTotal, setOrderTotal] = useState(0);
  
  const items = useCartStore((state) => state.items);
  const total = useCartStore((state) => state.getTotal());
  const clearCart = useCartStore((state) => state.clearCart);
  const itemCount = useCartStore((state) => state.getItemCount());
  const addOrder = useAdminStore((state) => state.addOrder);
  const getAvailableTimeSlots = useAdminStore((state) => state.getAvailableTimeSlots);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
  });

  const pickupTimeOptions = getAvailableTimeSlots();

  const onSubmit = async (data: CheckoutFormData) => {
    setIsSubmitting(true);
    
    // Simulate a small delay for UX
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    // Create order items
    const orderItems = items.map((item) => ({
      menu_item_id: item.menuItem.id,
      quantity: item.quantity,
      unit_price: item.menuItem.price,
      total_price: item.menuItem.price * item.quantity,
      notes: item.notes,
      menu_item: item.menuItem,
    }));
    
    // Create the order
    const order = await addOrder(
      {
        customer_name: data.name,
        customer_phone: data.phone,
        customer_email: data.email || undefined,
        pickup_time: data.pickupTime,
        notes: data.notes,
        subtotal: total,
        total: total,
        status: 'pending',
        payment_method: 'cash',
      },
      orderItems
    );
    
    setOrderNumber(order.order_number);
    setOrderTotal(total);
    setIsComplete(true);
    clearCart();
    setIsSubmitting(false);
  };

  // Redirect if cart is empty and not complete
  if (items.length === 0 && !isComplete) {
    return (
      <main className="min-h-screen bg-background">
        <Header />
        <div className="px-4 py-16 text-center">
          <h1 className="text-xl font-semibold text-primary mb-4">
            Je winkelmand is leeg
          </h1>
          <Link href="/menu">
            <Button variant="primary">Bekijk het menu</Button>
          </Link>
        </div>
        <BottomNav />
      </main>
    );
  }

  // Order Complete Screen
  if (isComplete) {
    return (
      <main className="min-h-screen bg-background">
        <Header />
        <div className="px-4 py-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center max-w-md mx-auto"
          >
            <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-success" />
            </div>
            <h1 className="text-2xl font-bold text-primary mb-2">
              Bestelling geplaatst!
            </h1>
            <p className="text-secondary mb-6">
              Je bestelling is ontvangen en wordt klaargemaakt.
            </p>
            
            <Card padding="lg" className="text-left mb-8">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-secondary">Bestelnummer</span>
                  <span className="font-bold text-thawan-green text-lg">{orderNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary">Totaal</span>
                  <span className="font-semibold text-thawan-gold">{formatPrice(orderTotal)}</span>
                </div>
              </div>
              <div className="mt-4 p-3 bg-thawan-yellow-soft rounded-lg">
                <p className="text-sm text-primary">
                  Vermeld dit bestelnummer bij het afhalen zodat we je bestelling snel kunnen vinden.
                </p>
              </div>
            </Card>

            <div className="space-y-3">
              <p className="text-sm text-secondary">
                Je ontvangt een bevestiging via telefoon.
              </p>
              <Link href="/menu">
                <Button variant="primary" fullWidth>
                  Terug naar menu
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
        <BottomNav />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="px-4 py-6 pb-32">
        {/* Page Header */}
        <div className="flex items-center gap-3 mb-6">
          <Link
            href="/cart"
            className="p-2 rounded-xl hover:bg-primary/5 transition-colors ios-press"
          >
            <ArrowLeft className="w-6 h-6 text-primary" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-primary">Afrekenen</h1>
            <p className="text-sm text-secondary">
              {itemCount} {itemCount === 1 ? 'item' : 'items'} - {formatPrice(total)}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Contact Details */}
          <Card padding="lg">
            <h2 className="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-thawan-green" />
              Contactgegevens
            </h2>
            <div className="space-y-4">
              <Input
                label="Naam *"
                placeholder="Je volledige naam"
                leftIcon={<User className="w-5 h-5" />}
                error={errors.name?.message}
                {...register('name')}
              />
              <Input
                label="Telefoonnummer *"
                type="tel"
                placeholder="0470 12 34 56"
                leftIcon={<Phone className="w-5 h-5" />}
                error={errors.phone?.message}
                {...register('phone')}
              />
              <Input
                label="E-mail (optioneel)"
                type="email"
                placeholder="je@email.be"
                leftIcon={<Mail className="w-5 h-5" />}
                error={errors.email?.message}
                {...register('email')}
              />
            </div>
          </Card>

          {/* Pickup Time */}
          <Card padding="lg">
            <h2 className="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-thawan-green" />
              Ophaaltijd
            </h2>
            <Select
              label="Kies wanneer je wilt afhalen *"
              options={pickupTimeOptions}
              error={errors.pickupTime?.message}
              {...register('pickupTime')}
            />
            <p className="mt-2 text-sm text-secondary">
              Bereidingstijd is ongeveer 20-30 minuten.
            </p>
          </Card>

          {/* Notes */}
          <Card padding="lg">
            <h2 className="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-thawan-green" />
              Opmerkingen
            </h2>
            <Textarea
              placeholder="Speciale wensen, allergieën, extra informatie..."
              {...register('notes')}
            />
          </Card>

          {/* Order Summary */}
          <Card padding="lg">
            <h2 className="text-lg font-semibold text-primary mb-4">
              Besteloverzicht
            </h2>
            <div className="space-y-2 mb-4">
              {items.map((item) => (
                <div key={item.menuItem.id} className="flex justify-between text-sm">
                  <span className="text-secondary">
                    {item.quantity}x {item.menuItem.name}
                  </span>
                  <span className="text-primary">
                    {formatPrice(item.menuItem.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-border flex justify-between items-center">
              <span className="font-semibold text-primary">Totaal</span>
              <span className="text-xl font-bold text-thawan-gold">
                {formatPrice(total)}
              </span>
            </div>
          </Card>

          {/* Submit Button */}
          <Button
            type="submit"
            variant="gold"
            size="lg"
            fullWidth
            isLoading={isSubmitting}
          >
            Bestelling plaatsen
          </Button>

          <p className="text-xs text-secondary text-center">
            Door te bestellen ga je akkoord met onze voorwaarden. Betaling bij afhalen.
          </p>
        </form>
      </div>

      <BottomNav />
    </main>
  );
}
