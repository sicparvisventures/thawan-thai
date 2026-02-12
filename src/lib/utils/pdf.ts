// =====================================================
// PDF REPORT GENERATION
// =====================================================
// Generates printable PDF reports for orders and sales
// Uses browser's print functionality for simplicity

import type { Order } from '@/types';
import { formatCurrency } from './format';

interface ReportData {
  orders: Order[];
  startDate: string;
  endDate: string;
}

// Generate HTML content for the report
function generateReportHTML(data: ReportData): string {
  const { orders, startDate, endDate } = data;
  
  // Calculate totals
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const completedOrders = orders.filter(o => o.status === 'completed').length;
  const cancelledOrders = orders.filter(o => o.status === 'cancelled').length;
  const avgOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0;

  // Group orders by date
  const ordersByDate = orders.reduce((acc, order) => {
    const date = new Date(order.created_at).toLocaleDateString('nl-BE');
    if (!acc[date]) acc[date] = [];
    acc[date].push(order);
    return acc;
  }, {} as Record<string, Order[]>);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('nl-BE', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (dateStr: string) => {
    return new Date(dateStr).toLocaleTimeString('nl-BE', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const statusLabels: Record<string, string> = {
    pending: 'In afwachting',
    confirmed: 'Bevestigd',
    preparing: 'In bereiding',
    ready: 'Klaar',
    completed: 'Afgehaald',
    cancelled: 'Geannuleerd',
  };

  return `
<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thawan Thai - Rapport ${formatDate(startDate)} - ${formatDate(endDate)}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 12px;
      line-height: 1.5;
      color: #1a1a1a;
      padding: 20px;
    }
    .header {
      text-align: center;
      margin-bottom: 30px;
      padding-bottom: 20px;
      border-bottom: 2px solid #1A5653;
    }
    .header h1 {
      font-size: 24px;
      color: #1A5653;
      margin-bottom: 5px;
    }
    .header p {
      color: #666;
    }
    .summary {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 15px;
      margin-bottom: 30px;
    }
    .summary-card {
      background: #f5f5f5;
      padding: 15px;
      border-radius: 8px;
      text-align: center;
    }
    .summary-card .value {
      font-size: 24px;
      font-weight: bold;
      color: #1A5653;
    }
    .summary-card .label {
      color: #666;
      font-size: 11px;
      text-transform: uppercase;
    }
    .date-section {
      margin-bottom: 25px;
    }
    .date-header {
      background: #1A5653;
      color: white;
      padding: 8px 15px;
      font-weight: bold;
      margin-bottom: 10px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 10px;
    }
    th, td {
      padding: 8px 10px;
      text-align: left;
      border-bottom: 1px solid #ddd;
    }
    th {
      background: #f5f5f5;
      font-weight: 600;
      font-size: 11px;
      text-transform: uppercase;
      color: #666;
    }
    .order-number {
      font-weight: bold;
      color: #1A5653;
    }
    .status {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 10px;
      font-weight: 500;
    }
    .status-completed { background: #d4edda; color: #155724; }
    .status-cancelled { background: #f8d7da; color: #721c24; }
    .status-pending { background: #fff3cd; color: #856404; }
    .status-preparing { background: #d1ecf1; color: #0c5460; }
    .status-ready { background: #cce5ff; color: #004085; }
    .status-confirmed { background: #e2e3e5; color: #383d41; }
    .total {
      font-weight: bold;
      text-align: right;
    }
    .footer {
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px solid #ddd;
      text-align: center;
      color: #666;
      font-size: 10px;
    }
    @media print {
      body { padding: 0; }
      .no-print { display: none; }
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>Thawan Thai Take-Away</h1>
    <p>Bestellingenrapport: ${formatDate(startDate)} - ${formatDate(endDate)}</p>
  </div>

  <div class="summary">
    <div class="summary-card">
      <div class="value">${orders.length}</div>
      <div class="label">Totaal Bestellingen</div>
    </div>
    <div class="summary-card">
      <div class="value">${formatCurrency(totalRevenue)}</div>
      <div class="label">Totale Omzet</div>
    </div>
    <div class="summary-card">
      <div class="value">${completedOrders}</div>
      <div class="label">Afgehaald</div>
    </div>
    <div class="summary-card">
      <div class="value">${formatCurrency(avgOrderValue)}</div>
      <div class="label">Gem. Bestelling</div>
    </div>
  </div>

  ${Object.entries(ordersByDate).map(([date, dateOrders]) => `
    <div class="date-section">
      <div class="date-header">${date} - ${dateOrders.length} bestellingen - ${formatCurrency(dateOrders.reduce((s, o) => s + o.total, 0))}</div>
      <table>
        <thead>
          <tr>
            <th>Bestelnr</th>
            <th>Tijd</th>
            <th>Klant</th>
            <th>Telefoon</th>
            <th>Afhalen</th>
            <th>Status</th>
            <th style="text-align: right">Totaal</th>
          </tr>
        </thead>
        <tbody>
          ${dateOrders.map(order => `
            <tr>
              <td class="order-number">${order.order_number}</td>
              <td>${formatTime(order.created_at)}</td>
              <td>${order.customer_name}</td>
              <td>${order.customer_phone}</td>
              <td>${order.pickup_time}</td>
              <td><span class="status status-${order.status}">${statusLabels[order.status]}</span></td>
              <td class="total">${formatCurrency(order.total)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `).join('')}

  <div class="footer">
    <p>Gegenereerd op ${new Date().toLocaleString('nl-BE')} | Thawan Thai Take-Away | J. Eggermontstraat 72, 9050 Ledeberg</p>
  </div>
</body>
</html>
  `;
}

// Open report in new window for printing/saving as PDF
export function generateOrderReport(data: ReportData): void {
  const html = generateReportHTML(data);
  
  // Open in new window
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(html);
    printWindow.document.close();
    
    // Auto-trigger print dialog after content loads
    printWindow.onload = () => {
      setTimeout(() => {
        printWindow.print();
      }, 250);
    };
  }
}

// Generate a simple receipt for a single order
export function generateOrderReceipt(order: Order): void {
  const formatTime = (dateStr: string) => {
    return new Date(dateStr).toLocaleString('nl-BE', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const html = `
<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8">
  <title>Bestelling ${order.order_number}</title>
  <style>
    body {
      font-family: monospace;
      font-size: 12px;
      max-width: 300px;
      margin: 0 auto;
      padding: 20px;
    }
    .center { text-align: center; }
    .bold { font-weight: bold; }
    .divider { border-top: 1px dashed #000; margin: 10px 0; }
    .row { display: flex; justify-content: space-between; }
    h1 { font-size: 16px; margin: 0; }
    h2 { font-size: 20px; margin: 10px 0; }
  </style>
</head>
<body>
  <div class="center">
    <h1>THAWAN THAI</h1>
    <p>Take-Away</p>
    <p>J. Eggermontstraat 72</p>
    <p>9050 Ledeberg</p>
    <p>Tel: 09/324 01 01</p>
  </div>
  
  <div class="divider"></div>
  
  <div class="center">
    <h2>${order.order_number}</h2>
    <p>${formatTime(order.created_at)}</p>
  </div>
  
  <div class="divider"></div>
  
  <p class="bold">Klant: ${order.customer_name}</p>
  <p>Tel: ${order.customer_phone}</p>
  <p class="bold">Afhalen: ${order.pickup_time}</p>
  
  <div class="divider"></div>
  
  ${order.items?.map(item => `
    <div class="row">
      <span>${item.quantity}x ${item.menu_item?.name || 'Item'}</span>
      <span>${formatCurrency(item.total_price)}</span>
    </div>
    ${item.notes ? `<p style="font-size:10px;color:#666;">  ${item.notes}</p>` : ''}
  `).join('') || ''}
  
  <div class="divider"></div>
  
  <div class="row bold" style="font-size:14px;">
    <span>TOTAAL</span>
    <span>${formatCurrency(order.total)}</span>
  </div>
  
  <div class="divider"></div>
  
  ${order.notes ? `<p>Opmerking: ${order.notes}</p>` : ''}
  
  <div class="center" style="margin-top:20px;">
    <p>Bedankt voor uw bestelling!</p>
  </div>
</body>
</html>
  `;

  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.onload = () => {
      setTimeout(() => printWindow.print(), 250);
    };
  }
}

