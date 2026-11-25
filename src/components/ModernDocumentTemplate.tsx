import { forwardRef } from 'react';
import { Building2 } from 'lucide-react';

export interface DocumentItem {
  itemCode?: string;
  description: string;
  serialNo?: string;
  warranty?: string;
  rate: number;
  quantity: number;
  discount?: number;
  amount: number;
  originalPrice?: number;
}

export interface FinancialSummary {
  grossTotal: number;
  discount: number;
  subtotal: number;
  tax?: number;
  surcharge?: number;
  netTotal: number;
  received?: number;
  balance?: number;
}

export interface ShopInfo {
  name: string;
  subName?: string;
  logo?: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  instagram?: string;
  tiktok?: string;
  youtube?: string;
}

export interface CustomerInfo {
  name: string;
  address?: string;
  phone?: string;
  email?: string;
  nic?: string;
}

export interface DocumentMetaInfo {
  documentNumber: string;
  date: string;
  time?: string;
  billedBy?: string;
  paymentMode?: string;
}

export interface ModernDocumentTemplateProps {
  ref?: React.Ref<HTMLDivElement>;
  documentType: 'invoice' | 'quotation' | 'estimate'; // Title type
  shopInfo: ShopInfo;
  customerInfo: CustomerInfo;
  metaInfo: DocumentMetaInfo;
  items: DocumentItem[];
  financialSummary: FinancialSummary;
  validityPeriod?: string; // For quotations/estimates
  notes?: string;
  terms?: string;
  watermarkUrl?: string;
  formatCurrency: (amount: number) => string;
  formatDate: (dateString: string) => string;
}

const getDocumentTitle = (type: 'invoice' | 'quotation' | 'estimate'): string => {
  switch (type) {
    case 'invoice':
      return 'TAX INVOICE';
    case 'quotation':
      return 'QUOTATION';
    case 'estimate':
      return 'ESTIMATE';
    default:
      return 'SALES DOCUMENT';
  }
};

export const ModernDocumentTemplate = forwardRef<HTMLDivElement, ModernDocumentTemplateProps>(
  (
    {
      documentType,
      shopInfo,
      customerInfo,
      metaInfo,
      items,
      financialSummary,
      notes,
      terms,
      formatCurrency,
      formatDate,
    },
    ref
  ) => {
    const formatWarrantyCode = (warranty?: string): string => {
      if (!warranty) return 'N/W';
      const w = warranty.toLowerCase().trim();
      if (w.includes('lifetime') || w.includes('life time')) return 'L/W';
      if (w.includes('no warranty') || w === 'n/w' || w === 'none') return 'N/W';
      const yearMatch = w.match(/(\d+)\s*y(ear)?s?/i);
      if (yearMatch) return `${yearMatch[1]}Y`;
      const monthMatch = w.match(/(\d+)\s*m(onth)?s?/i);
      if (monthMatch) return `${monthMatch[1]}M`;
      const weekMatch = w.match(/(\d+)\s*w(eek)?s?/i);
      if (weekMatch) return `${weekMatch[1]}W`;
      const dayMatch = w.match(/(\d+)\s*d(ay)?s?/i);
      if (dayMatch) return `${dayMatch[1]}D`;
      return warranty.length > 5 ? warranty.substring(0, 5) : warranty;
    };

    const documentTitle = getDocumentTitle(documentType);

    return (
      <div ref={ref} className="modern-document-template">
        <style>{`
          /* ═══════════════════════════════════════════════════════════════
             INK-EFFICIENT BLACK & WHITE A4 PRINT DOCUMENT TEMPLATE
             Ecotec Computer Solutions - Monochrome Print Standard
             ═══════════════════════════════════════════════════════════════ */
          
          @media print {
            @page {
              size: A4 portrait;
              margin: 8mm 10mm;
            }
            
            html, body {
              margin: 0 !important;
              padding: 0 !important;
              width: 210mm !important;
              background: #FFFFFF !important;
              color: #111827 !important;
              color-adjust: exact !important;
              print-color-adjust: exact !important;
              -webkit-print-color-adjust: exact !important;
            }
            
            .modern-document-template {
              width: 100% !important;
              max-width: none !important;
              height: auto !important;
              min-height: 281mm !important;
              padding: 4mm 6mm !important;
              margin: 0 !important;
              background: #FFFFFF !important;
              color: #111827 !important;
              font-family: 'Segoe UI', 'Arial', sans-serif !important;
              font-size: 8.5pt !important;
              color-adjust: exact !important;
              print-color-adjust: exact !important;
              -webkit-print-color-adjust: exact !important;
              display: block !important;
            }

            .modern-document-template .doc-content-wrapper {
              display: block !important;
              min-height: 0 !important;
            }

            .modern-document-template .items-table-container {
              overflow: visible !important;
              min-height: auto !important;
              border: 1px solid #111827 !important;
              margin-bottom: 12px !important;
            }

            .items-table {
              page-break-inside: auto !important;
            }

            .items-table tr {
              break-inside: avoid !important;
              page-break-inside: avoid !important;
              page-break-after: auto !important;
            }

            .modern-document-template .doc-footer-and-signatures {
              break-inside: avoid !important;
              page-break-inside: avoid !important;
              margin-top: 15px !important;
            }
            
            .no-print {
              display: none !important;
            }
          }
          
          .modern-document-template {
            width: 210mm;
            min-height: 297mm;
            height: auto;
            padding: 10mm;
            margin: 0 auto;
            background: #FFFFFF;
            color: #111827;
            font-family: 'Segoe UI', 'Arial', sans-serif;
            font-size: 9pt;
            line-height: 1.4;
            box-sizing: border-box;
            color-adjust: exact;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
            display: flex;
            flex-direction: column;
            justify-content: flex-start;
          }

          .doc-content-wrapper {
            display: block;
            min-height: 0;
          }

          .doc-footer-and-signatures {
            flex: 0 0 auto;
            break-inside: avoid;
            page-break-inside: avoid;
          }

          /* ═══════════════════════════════════════════════════════════════
             HEADER SECTION - Clean Monochrome Box (Zero Ink Fill)
             ═══════════════════════════════════════════════════════════════ */
          
          .doc-header-banner {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            background: #FFFFFF;
            border: 1px solid #111827;
            border-bottom: 2px solid #111827;
            padding: 14px 16px;
            margin-bottom: 14px;
            min-height: 82px;
            position: relative;
          }

          .header-left-section {
            display: flex;
            align-items: center;
            gap: 12px;
            flex: 1;
          }

          .header-logo {
            width: 68px;
            height: 68px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #FFFFFF;
            border: 1px solid #111827;
            border-radius: 4px;
            flex-shrink: 0;
          }

          .header-logo img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            padding: 4px;
            filter: grayscale(100%) contrast(1.25);
          }

          .header-logo svg {
            width: 36px;
            height: 36px;
            color: #111827;
          }

          .header-company-info {
            display: flex;
            flex-direction: column;
            justify-content: center;
            color: #111827;
          }

          .header-company-name {
            font-size: 16pt;
            font-weight: 800;
            letter-spacing: 0.4px;
            margin: 0;
            color: #111827;
            text-transform: uppercase;
          }

          .header-company-subname {
            font-size: 9pt;
            font-weight: 600;
            margin: 2px 0 0 0;
            color: #374151;
          }

          .header-company-category {
            font-size: 7.5pt;
            margin-top: 3px;
            color: #4b5563;
            font-style: italic;
          }

          .header-right-section {
            text-align: right;
            color: #111827;
            font-size: 8pt;
            max-width: 45%;
          }

          .header-branch-title {
            font-weight: 700;
            font-size: 8.5pt;
            margin-bottom: 4px;
            color: #111827;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }

          .header-contact-row {
            margin: 2px 0;
            line-height: 1.35;
            color: #111827;
          }

          /* ═══════════════════════════════════════════════════════════════
             DOCUMENT TITLE & META GRID
             ═══════════════════════════════════════════════════════════════ */
          
          .doc-title-row {
            display: flex;
            justify-content: center;
            margin-bottom: 12px;
          }

          .doc-title-centered {
            font-size: 13pt;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 2px;
            color: #111827;
            text-align: center;
            border-top: 1px solid #111827;
            border-bottom: 2px solid #111827;
            padding: 5px 0;
            width: 55%;
            background: #FFFFFF;
          }

          .doc-meta-grid {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: 0;
            margin-bottom: 14px;
            border: 1px solid #111827;
            background: #FFFFFF;
          }

          .meta-column {
            border: none;
            border-right: 1px solid #111827;
            padding: 9px 11px;
            background: #FFFFFF;
          }

          .meta-column:last-child {
            border-right: none;
          }

          .meta-column-title {
            font-size: 7pt;
            font-weight: 700;
            color: #111827;
            text-transform: uppercase;
            margin-bottom: 5px;
            letter-spacing: 0.5px;
            border-bottom: 1px solid #111827;
            padding-bottom: 2px;
          }

          .meta-column-content {
            font-size: 8.5pt;
            line-height: 1.5;
            color: #111827;
          }

          .meta-column-content .label {
            display: inline;
            font-weight: 600;
            color: #374151;
          }

          .meta-column-content .value {
            display: inline;
            color: #111827;
          }

          .meta-row {
            margin-bottom: 3px;
          }

          /* ═══════════════════════════════════════════════════════════════
             ITEMS TABLE - Ink-Saving Monochrome Grid
             ═══════════════════════════════════════════════════════════════ */
          
          .items-table-container {
            position: relative;
            margin-bottom: 14px;
            border: 1px solid #111827;
            overflow: visible;
            display: block;
            background: #FFFFFF;
          }

          .items-table-wrapper {
            position: relative;
            z-index: 2;
          }

          .items-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 8pt;
            position: relative;
            z-index: 1;
            background: #FFFFFF;
          }

          .items-table thead {
            background: #FFFFFF;
            color: #111827;
            border-bottom: 2px solid #111827;
          }

          .items-table thead th {
            font-weight: 700;
            padding: 8px 6px;
            text-align: left;
            border: 1px solid #111827;
            font-size: 7pt;
            text-transform: uppercase;
            letter-spacing: 0.3px;
            color: #111827 !important;
            background: #FFFFFF !important;
            vertical-align: middle;
          }

          .items-table tbody tr {
            border-bottom: 1px solid #111827;
            break-inside: avoid;
            page-break-inside: avoid;
          }

          .items-table tbody td {
            padding: 7px 6px;
            border: 1px solid #111827;
            vertical-align: top;
            color: #111827;
            background: #FFFFFF;
          }

          .table-col-code {
            width: 6%;
            text-align: center;
            font-weight: 600;
            font-feature-settings: 'tnum' 1;
          }

          .table-col-description {
            width: 28%;
          }

          .table-col-warranty {
            width: 8%;
            text-align: center;
            font-weight: 600;
          }

          .table-col-serialno {
            width: 12%;
            text-align: center;
            font-feature-settings: 'tnum' 1;
          }

          .table-col-rate {
            width: 12%;
            text-align: right;
            font-feature-settings: 'tnum' 1;
          }

          .table-col-qty {
            width: 6%;
            text-align: center;
            font-weight: 600;
            font-feature-settings: 'tnum' 1;
          }

          .table-col-discount {
            width: 10%;
            text-align: right;
            font-feature-settings: 'tnum' 1;
          }

          .table-col-amount {
            width: 18%;
            text-align: right;
            font-weight: 700;
            font-feature-settings: 'tnum' 1;
            background: #FFFFFF;
          }

          .product-description-main {
            font-weight: 600;
            color: #111827;
            margin-bottom: 2px;
          }

          .product-description-sub {
            font-size: 7pt;
            color: #4b5563;
            line-height: 1.3;
            font-style: italic;
          }

          .warranty-badge {
            display: inline-block;
            background: #FFFFFF;
            color: #111827;
            border: 1px solid #111827;
            padding: 1px 4px;
            border-radius: 2px;
            font-weight: 600;
            font-size: 7pt;
          }

          /* ═══════════════════════════════════════════════════════════════
             FINANCIAL SUMMARY - Monochrome Split Layout
             ═══════════════════════════════════════════════════════════════ */
          
          .doc-summary-section {
            display: grid;
            grid-template-columns: 1fr 290px;
            gap: 15px;
            margin-bottom: 14px;
            break-inside: avoid;
            page-break-inside: avoid;
          }

          .summary-left {
            display: flex;
            align-items: flex-end;
            gap: 10px;
          }

          .items-count {
            font-size: 9pt;
            color: #111827;
          }

          .items-count-value {
            font-weight: 700;
            color: #111827;
            font-size: 10.5pt;
          }

          .summary-right {
            border: 1px solid #111827;
            background: #FFFFFF;
            padding: 10px 12px;
          }

          .summary-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 4px;
            font-size: 8.5pt;
            padding-bottom: 2px;
          }

          .summary-row-label {
            font-weight: 500;
            color: #111827;
          }

          .summary-row-value {
            font-weight: 600;
            font-feature-settings: 'tnum' 1;
            text-align: right;
            min-width: 90px;
            color: #111827;
          }

          .summary-row.total {
            border-top: 2px solid #111827;
            padding-top: 6px;
            margin-top: 6px;
            margin-bottom: 0;
            font-size: 9.5pt;
          }

          .summary-row.total .summary-row-label {
            font-weight: 800;
            color: #111827;
          }

          .summary-row.total .summary-row-value {
            font-size: 10.5pt;
            font-weight: 800;
            color: #111827;
          }

          /* ═══════════════════════════════════════════════════════════════
             TERMS, DISCLAIMER & FOOTER
             ═══════════════════════════════════════════════════════════════ */
          
          .doc-footer {
            border-top: 1px solid #111827;
            padding-top: 8px;
            margin-top: 14px;
            font-size: 7pt;
            color: #111827;
            text-align: center;
            background: #FFFFFF;
          }

          .doc-footer-text {
            margin: 2px 0;
            line-height: 1.45;
            color: #111827;
          }

          .doc-terms-block {
            background: #FFFFFF;
            border: 1px solid #111827;
            padding: 8px 11px;
            margin-bottom: 10px;
            font-size: 7.5pt;
            line-height: 1.5;
            color: #111827;
            break-inside: avoid;
            page-break-inside: avoid;
          }

          .doc-terms-title {
            font-weight: 700;
            color: #111827;
            margin-bottom: 3px;
            text-transform: uppercase;
            font-size: 7.5pt;
            letter-spacing: 0.3px;
            border-bottom: 1px solid #111827;
            padding-bottom: 2px;
          }

          .doc-purchaser-disclaimer {
            background: #FFFFFF;
            border: none;
            padding: 8px 0;
            margin-bottom: 20px;
            font-size: 7.5pt;
            line-height: 1.45;
            color: #111827;
            text-align: center;
            font-style: italic;
            break-inside: avoid;
            page-break-inside: avoid;
          }

          .doc-signature-table {
            width: 100%;
            border-collapse: collapse;
            table-layout: fixed;
            text-align: center;
            break-inside: avoid;
            page-break-inside: avoid;
            margin: 0;
            padding: 0;
          }

          .doc-signature-table td {
            padding: 0;
            vertical-align: bottom;
          }

          .doc-signature-col {
            width: 23%;
          }

          .doc-signature-spacer {
            width: 2.6%;
          }

          .doc-signature-area {
            height: 44px;
            overflow: visible;
          }

          .doc-signature-label {
            border-top: 1px solid #111827;
            padding-top: 5px;
            font-size: 9px;
            font-weight: 700;
            text-transform: uppercase;
            color: #111827;
            text-align: center;
          }
        `}</style>

        {/* Content Wrapper - Flexible Middle Section */}
        <div className="doc-content-wrapper">
          {/* Header Banner */}
          <div className="doc-header-banner">
            <div className="header-left-section">
              <div className="header-logo">
                {shopInfo.logo ? (
                  <img src={shopInfo.logo} alt="Shop Logo" />
                ) : (
                  <Building2 style={{ width: '36px', height: '36px', color: '#111827' }} />
                )}
              </div>
              <div className="header-company-info">
                <div className="header-company-name">{shopInfo.name}</div>
                {shopInfo.subName && <div className="header-company-subname">{shopInfo.subName}</div>}
                <div className="header-company-category">Computer Solutions & Retail</div>
              </div>
            </div>
            <div className="header-right-section">
              <div className="header-branch-title">HEAD OFFICE</div>
              <div className="header-contact-row">{shopInfo.address}</div>
              <div className="header-contact-row" style={{ marginTop: '3px', fontWeight: '600' }}>
                {shopInfo.email}
              </div>
              <div className="header-contact-row">{shopInfo.phone}</div>
            </div>
          </div>

        {/* Document Title */}
        <div className="doc-title-row">
          <div className="doc-title-centered">{documentTitle}</div>
        </div>

        {/* Meta Information Grid - 3 columns */}
        <div className="doc-meta-grid">
          {/* Left: Customer Information */}
          <div className="meta-column">
            <div className="meta-column-title">CUSTOMER DETAILS</div>
            <div className="meta-column-content">
              <div className="meta-row">
                <span className="label">Name:</span><br />
                <span className="value" style={{ fontWeight: '600' }}>{customerInfo.name}</span>
              </div>
              {customerInfo.address && (
                <div className="meta-row">
                  <span className="label">Address:</span><br />
                  <span className="value">{customerInfo.address}</span>
                </div>
              )}
              {customerInfo.phone && (
                <div className="meta-row">
                  <span className="label">Phone:</span><br />
                  <span className="value">{customerInfo.phone}</span>
                </div>
              )}
            </div>
          </div>

          {/* Middle: Document Number & Payment */}
          <div className="meta-column">
            <div className="meta-column-title">DOCUMENT REFERENCE</div>
            <div className="meta-column-content">
              <div className="meta-row">
                <span className="label">Document No:</span><br />
                <span className="value" style={{ fontWeight: '700', fontSize: '9pt', color: '#111827' }}>
                  {metaInfo.documentNumber}
                </span>
              </div>
              {metaInfo.paymentMode && (
                <div className="meta-row">
                  <span className="label">Payment Mode:</span><br />
                  <span className="value">{metaInfo.paymentMode}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right: Date & Billing Info */}
          <div className="meta-column">
            <div className="meta-column-title">ISSUANCE DETAILS</div>
            <div className="meta-column-content">
              <div className="meta-row">
                <span className="label">Date:</span><br />
                <span className="value">{formatDate(metaInfo.date)}</span>
              </div>
              {metaInfo.time && (
                <div className="meta-row">
                  <span className="label">Time:</span><br />
                  <span className="value">{metaInfo.time}</span>
                </div>
              )}
              {metaInfo.billedBy && (
                <div className="meta-row">
                  <span className="label">Billed By:</span><br />
                  <span className="value">{metaInfo.billedBy}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="items-table-container">
          <div className="items-table-wrapper">
            <table className="items-table">
              <thead>
                <tr>
                  <th className="table-col-code">#</th>
                  <th className="table-col-description">Item Description</th>
                  <th className="table-col-warranty">Warranty</th>
                  <th className="table-col-serialno">Serial No (S/N)</th>
                  <th className="table-col-rate">Rate (Unit Price)</th>
                  <th className="table-col-qty">Qty</th>
                  <th className="table-col-discount">Discount</th>
                  <th className="table-col-amount">Amount (LKR)</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => (
                  <tr key={index}>
                    <td className="table-col-code">{item.itemCode || `#${index + 1}`}</td>
                    <td className="table-col-description">
                      <div className="product-description-main">{item.description}</div>
                      {item.description && (
                        <div className="product-description-sub">
                          {item.originalPrice && item.originalPrice !== item.rate
                            ? `Regular: ${formatCurrency(item.originalPrice)}`
                            : ''}
                        </div>
                      )}
                    </td>
                    <td className="table-col-warranty">
                      {item.warranty && (
                        <span className="warranty-badge">{formatWarrantyCode(item.warranty)}</span>
                      )}
                    </td>
                    <td className="table-col-serialno">{item.serialNo || '-'}</td>
                    <td className="table-col-rate">{formatCurrency(item.rate)}</td>
                    <td className="table-col-qty">{item.quantity}</td>
                    <td className="table-col-discount">
                      {item.discount ? `${item.discount}%` : '-'}
                    </td>
                    <td className="table-col-amount">{formatCurrency(item.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

          {/* Financial Summary Section */}
          <div className="doc-summary-section">
            <div className="summary-left">
              <div className="items-count">
                Number of Items: <span className="items-count-value">{items.length}</span>
              </div>
            </div>
            <div className="summary-right">
              <div className="summary-row">
                <span className="summary-row-label">Gross Total:</span>
                <span className="summary-row-value">{formatCurrency(financialSummary.grossTotal)}</span>
              </div>
              {financialSummary.discount > 0 && (
                <div className="summary-row">
                  <span className="summary-row-label">Discount:</span>
                  <span className="summary-row-value">- {formatCurrency(Math.abs(financialSummary.discount))}</span>
                </div>
              )}
              {financialSummary.surcharge !== undefined && financialSummary.surcharge > 0 && (
                <div className="summary-row">
                  <span className="summary-row-label">Card Surcharge:</span>
                  <span className="summary-row-value">+{formatCurrency(financialSummary.surcharge)}</span>
                </div>
              )}
              {financialSummary.tax !== undefined && financialSummary.tax > 0 && (
                <div className="summary-row">
                  <span className="summary-row-label">Tax:</span>
                  <span className="summary-row-value">+{formatCurrency(financialSummary.tax)}</span>
                </div>
              )}
              <div className="summary-row total">
                <span className="summary-row-label">NET TOTAL:</span>
                <span className="summary-row-value">{formatCurrency(financialSummary.netTotal)}</span>
              </div>
              {documentType === 'invoice' && financialSummary.received !== undefined && (
                <div className="summary-row">
                  <span className="summary-row-label">Received:</span>
                  <span className="summary-row-value">{formatCurrency(financialSummary.received)}</span>
                </div>
              )}
              {documentType === 'invoice' && financialSummary.balance !== undefined && (
                <div className="summary-row" style={{ borderTop: '1px dashed #ccc', paddingTop: '4px' }}>
                  <span className="summary-row-label">Balance:</span>
                  <span className="summary-row-value">{formatCurrency(financialSummary.balance)}</span>
                </div>
              )}
            </div>
          </div>

          {/* Terms & Warranty Clause */}
          {terms && (
            <div className="doc-terms-block">
              <div className="doc-terms-title">Terms & Conditions</div>
              <div>{terms}</div>
            </div>
          )}

          {notes && (
            <div className="doc-terms-block">
              <div className="doc-terms-title">Additional Notes</div>
              <div>{notes}</div>
            </div>
          )}
        </div>

        {/* Footer and Signature Section - Anchored at Bottom */}
        <div className="doc-footer-and-signatures">
          {/* Purchaser Disclaimer - Above Signatures */}
          <div className="doc-purchaser-disclaimer">
            "I as the purchaser/representative here confirm all the terms read carefully and received above goods in expected condition."
          </div>

          {/* Signature Section - Fail-safe 4-column HTML table (fixed % widths).
              A real <table> is used instead of CSS grid/flex because the
              quotation/estimate print flow clones innerHTML into a standalone
              window where Tailwind utilities are NOT loaded, which used to
              collapse the 4 columns into a vertical stack overlapping the
              Additional Notes / warranty clauses. */}
          <table className="doc-signature-table">
            <tbody>
              <tr>
                <td className="doc-signature-col">
                  <div className="doc-signature-area" aria-hidden="true"></div>
                  <div className="doc-signature-label">Customer's Signature</div>
                </td>
                <td className="doc-signature-spacer" aria-hidden="true"></td>
                <td className="doc-signature-col">
                  <div className="doc-signature-area" aria-hidden="true"></div>
                  <div className="doc-signature-label">Name &amp; NIC</div>
                </td>
                <td className="doc-signature-spacer" aria-hidden="true"></td>
                <td className="doc-signature-col">
                  <div className="doc-signature-area" aria-hidden="true"></div>
                  <div className="doc-signature-label">Checked By</div>
                </td>
                <td className="doc-signature-spacer" aria-hidden="true"></td>
                <td className="doc-signature-col">
                  <div className="doc-signature-area" aria-hidden="true"></div>
                  <div className="doc-signature-label">Authorised By (Seal &amp; Sign)</div>
                </td>
              </tr>
            </tbody>
          </table>

          {/* Footer */}
          <div className="doc-footer">
            <div className="doc-footer-text">
              <strong>{shopInfo.name}</strong> | {shopInfo.address} | {shopInfo.phone} | {shopInfo.email}
            </div>
            <div className="doc-footer-text">
              Insta: {shopInfo.instagram || 'ecoteccomputersolutions'} | TikTok: {shopInfo.tiktok || '@ecoteccomputersolutions'} | YouTube: {shopInfo.youtube || '@ecoteccomputersolutions'}
            </div>
            <div className="doc-footer-text">
              © {new Date().getFullYear()} {shopInfo.name}. All Rights Reserved.
            </div>
          </div>
        </div>
      </div>
    );
  }
);

ModernDocumentTemplate.displayName = 'ModernDocumentTemplate';

export default ModernDocumentTemplate;
