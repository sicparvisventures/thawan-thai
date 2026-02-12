/**
 * Format price to EUR currency string
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('nl-BE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}

/**
 * Alias for formatPrice
 */
export const formatCurrency = formatPrice;

/**
 * Format date to Dutch locale
 */
export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('nl-BE', {
    dateStyle: 'long',
  }).format(d);
}

/**
 * Format time to Dutch locale
 */
export function formatTime(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('nl-BE', {
    timeStyle: 'short',
  }).format(d);
}

/**
 * Format datetime to Dutch locale
 */
export function formatDateTime(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('nl-BE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(d);
}

/**
 * Generate order number
 */
export function generateOrderNumber(): string {
  const date = new Date();
  const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `TT-${dateStr}-${random}`;
}

/**
 * Generate unique ID
 */
export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + 
         Math.random().toString(36).substring(2, 15);
}

/**
 * Truncate text with ellipsis
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + '...';
}

/**
 * Slugify text for URLs
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

/**
 * Capitalize first letter
 */
export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Check if restaurant is currently open
 */
export function isRestaurantOpen(): { isOpen: boolean; message: string } {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1 = Monday, etc.
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const currentTime = hours * 60 + minutes;

  // Opening hours in minutes from midnight
  const lunchStart = 11 * 60 + 30; // 11:30
  const lunchEnd = 14 * 60; // 14:00
  const dinnerStart = 17 * 60; // 17:00
  const dinnerEnd = 22 * 60; // 22:00

  // Closed days: Monday (1) and Tuesday (2)
  if (day === 1 || day === 2) {
    return { isOpen: false, message: 'Gesloten' };
  }

  // Wednesday and Saturday: dinner only
  if (day === 3 || day === 6) {
    if (currentTime >= dinnerStart && currentTime < dinnerEnd) {
      return { isOpen: true, message: 'Open tot 22:00' };
    }
    return { isOpen: false, message: 'Open vanaf 17:00' };
  }

  // Thursday, Friday, Sunday: lunch and dinner
  if (currentTime >= lunchStart && currentTime < lunchEnd) {
    return { isOpen: true, message: 'Open tot 14:00' };
  }
  if (currentTime >= dinnerStart && currentTime < dinnerEnd) {
    return { isOpen: true, message: 'Open tot 22:00' };
  }
  if (currentTime < lunchStart) {
    return { isOpen: false, message: 'Open vanaf 11:30' };
  }
  if (currentTime >= lunchEnd && currentTime < dinnerStart) {
    return { isOpen: false, message: 'Open vanaf 17:00' };
  }

  return { isOpen: false, message: 'Gesloten' };
}

