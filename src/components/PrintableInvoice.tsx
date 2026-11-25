import { forwardRef } from 'react';
import type { Invoice, Customer } from '../data/mockData';
import type { 
  DocumentItem, 
  FinancialSummary, 
  ShopInfo, 
  CustomerInfo, 
  DocumentMetaInfo 
} from './ModernDocumentTemplate';
import ModernDocumentTemplate from './ModernDocumentTemplate';

interface InvoiceItemWithWarranty {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  originalPrice?: number;
  total: number;
  warrantyDueDate?: string;
  warranty?: string; // Product warranty period (e.g., "1 year", "6 months")
  serialNo?: string;
}

// Branding settings for PDF header
export interface InvoiceBranding {
  name?: string;
  subName?: string;
  logo?: string;
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
  instagram?: string;
  tiktok?: string;
  youtube?: string;
}

interface PrintableInvoiceProps {
  invoice: Invoice & {
    buyingDate?: string;
    items: InvoiceItemWithWarranty[];
  };
  customer?: Customer | null;
  branding?: InvoiceBranding;
}

export const PrintableInvoice = forwardRef<HTMLDivElement, PrintableInvoiceProps>(
  ({ invoice, customer, branding }, ref) => {
    // Use branding values with fallbacks
    const shopName = branding?.name || 'Ecotec Computer Solutions';
    const shopSubName = branding?.subName || 'Computer Solutions';
    const shopLogo = branding?.logo || '/logo.png';
    const shopAddress = branding?.address || 'No.09, Mulatiyana Junction, Mulatiyana, Matara, Sri Lanka, 81071';
    const shopPhone = branding?.phone || '071 145 3382';
    const shopEmail = branding?.email || 'ecoteccomputersolutions@gmail.com';
    const shopWebsite = branding?.website || '';

    // Check if this is a walk-in customer
    const isWalkIn = invoice.customerId === 'walk-in' || 
                     invoice.customerName?.toLowerCase().includes('walk-in') ||
                     invoice.customerName?.toLowerCase().includes('walkin');

    const formatCurrency = (amount: number) => {
      const n = Number(amount) || 0;
      const formatted = Math.abs(n).toLocaleString('en-LK', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      return n < 0 ? `- LKR ${formatted}` : `LKR ${formatted}`;
    };

    const formatDate = (dateString: string) => {
      return new Date(dateString).toLocaleDateString('en-GB', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).split('/').reverse().join('-');
    };

    // Transform invoice data to ModernDocumentTemplate format
    const shopInfo: ShopInfo = {
      name: shopName,
      subName: shopSubName,
      logo: shopLogo,
      address: shopAddress,
      phone: shopPhone,
      email: shopEmail,
      website: shopWebsite,
      instagram: branding?.instagram || 'ecoteccomputersolutions',
      tiktok: branding?.tiktok || '@ecoteccomputersolutions',
      youtube: branding?.youtube || '@ecoteccomputersolutions',
    };

    const customerInfo: CustomerInfo = {
      name: isWalkIn ? 'Walk-in Customer' : invoice.customerName || 'N/A',
      phone: customer?.phone,
      email: customer?.email,
    };

    const metaInfo: DocumentMetaInfo = {
      documentNumber: invoice.id.replace('INV-', ''),
      date: invoice.date,
      paymentMode: 'Payment',
      billedBy: 'System',
    };

    const documentItems: DocumentItem[] = invoice.items.map((item, index) => ({
      itemCode: `#${index + 1}`,
      description: item.productName,
      warranty: item.warranty,
      serialNo: item.serialNo || '-',
      rate: item.unitPrice,
      quantity: item.quantity,
      discount: 0,
      amount: item.total,
      originalPrice: item.originalPrice,
    }));

    const toNum = (v: unknown): number => {
      const n = Number(v);
      return Number.isNaN(n) ? 0 : n;
    };

    const grossTotal = Math.max(0, toNum(invoice.subtotal));
    const clampedDiscount = Math.min(Math.max(0, toNum((invoice as any).discount)), grossTotal);
    const afterDiscount = Math.max(0, grossTotal - clampedDiscount);
    const taxAmount = Math.max(0, toNum(invoice.tax));
    const netTotal = Math.max(0, toNum(invoice.total));
    const received = Math.max(0, toNum(invoice.paidAmount));
    const balance = Math.max(0, toNum(invoice.dueAmount) || (netTotal - received));

    const financialSummary: FinancialSummary = {
      grossTotal,
      discount: clampedDiscount,
      subtotal: afterDiscount,
      tax: taxAmount,
      netTotal,
      received,
      balance,
    };

    const defaultTerms = `PLEASE PRODUCE THE INVOICE FOR WARRANTY. NO WARRANTY FOR CHIP BURNS, PHYSICAL DAMAGE OR CORROSION. 
Warranty covers only manufacturer's defects. Damage or defect due to other causes such as negligence, 
misuses, improper operation, power fluctuation, lightening, or other natural disasters, sabotage, or accident etc. 
(01M) = 30 Days, (03M) = 90 Days, (06M) = 180 Days, (01Y) = 350 Days, (02Y) = 700 Days, (03Y) = 1050 Days, 
(05Y) = 1750 Days, (10Y) = 3500 Days, (L/W) = Lifetime Warranty. (N/W) = No Warranty).`;

    return (
      <ModernDocumentTemplate
        ref={ref}
        documentType="invoice"
        shopInfo={shopInfo}
        customerInfo={customerInfo}
        metaInfo={metaInfo}
        items={documentItems}
        financialSummary={financialSummary}
        notes={invoice.notes || defaultTerms}
        formatCurrency={formatCurrency}
        formatDate={formatDate}
      />
    );
  }
);

PrintableInvoice.displayName = 'PrintableInvoice';

export default PrintableInvoice;
