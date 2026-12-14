import { jsPDF } from 'jspdf';

export const GST_RATE = 0.18;

export function calculateGstBreakdown(subtotal) {
  const cleanSubtotal = Number(subtotal) || 0;
  const gstAmount = Number((cleanSubtotal * GST_RATE).toFixed(2));
  const grandTotal = Number((cleanSubtotal + gstAmount).toFixed(2));
  return {
    subtotal: cleanSubtotal,
    gstAmount,
    grandTotal,
  };
}

export function downloadInvoicePdf({ cartItems, subtotal, gstAmount, grandTotal, customer = {} }) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 40;
  const contentWidth = pageWidth - margin * 2;
  const now = new Date();
  const invoiceNo = `AP-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}`;

  // Header band
  doc.setFillColor(153, 197, 196);
  doc.rect(0, 0, pageWidth, 88, 'F');

  doc.setTextColor(43, 48, 54);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text('AARYA POLYMER', margin, 38);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text('Plot No. 62, Sr. No. 290/B, Behind R.S. Engineering, M.I.D.C. Ahilyanagar - 414111, Maharashtra', margin, 56);
  doc.text('GSTIN: 27ACPPT2659H2ZX  |  Phone: +91 8177906464 / +91 8237583641  |  aaryanpolymer11@gmail.com', margin, 71);

  // Invoice title & metadata
  let y = 118;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('PROFORMA / GST INVOICE', margin, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Invoice No: ${invoiceNo}`, pageWidth - margin, y - 6, { align: 'right' });
  doc.text(`Date: ${now.toLocaleDateString('en-IN')}`, pageWidth - margin, y + 10, { align: 'right' });

  // Customer block
  y += 24;
  doc.setDrawColor(208, 223, 223);
  doc.setFillColor(243, 248, 248);
  doc.roundedRect(margin, y, contentWidth, 64, 4, 4, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('Bill To:', margin + 12, y + 18);

  doc.setFont('helvetica', 'normal');
  doc.text(`Name: ${customer.name?.trim() || 'Customer'}`, margin + 12, y + 34);
  doc.text(`Phone: ${customer.phone?.trim() || '-'}   |   Email: ${customer.email?.trim() || '-'}`, margin + 12, y + 50);

  // Table header
  y += 86;
  const colX = {
    no: margin + 8,
    name: margin + 36,
    pack: margin + 275,
    qty: margin + 340,
    rate: margin + 405,
    amt: pageWidth - margin - 8,
  };

  doc.setFillColor(43, 48, 54);
  doc.rect(margin, y, contentWidth, 24, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('#', colX.no, y + 16);
  doc.text('Product Description', colX.name, y + 16);
  doc.text('Pack', colX.pack, y + 16);
  doc.text('Qty', colX.qty, y + 16);
  doc.text('Rate (Rs.)', colX.rate, y + 16);
  doc.text('Amount (Rs.)', colX.amt, y + 16, { align: 'right' });

  // Table rows
  y += 24;
  doc.setTextColor(43, 48, 54);
  doc.setFont('helvetica', 'normal');

  cartItems.forEach((item, index) => {
    const lineAmount = item.newPrice * item.quantity;
    if (y > 720) {
      doc.addPage();
      y = 50;
    }

    if (index % 2 === 1) {
      doc.setFillColor(246, 250, 250);
      doc.rect(margin, y, contentWidth, 24, 'F');
    }

    const nameLines = doc.splitTextToSize(item.name, 225);
    const rowHeight = Math.max(24, nameLines.length * 13 + 10);

    doc.text(String(index + 1), colX.no, y + 16);
    doc.text(nameLines, colX.name, y + 16);
    doc.text(item.size || 'Std', colX.pack, y + 16);
    doc.text(String(item.quantity), colX.qty, y + 16);
    doc.text(item.newPrice.toFixed(2), colX.rate, y + 16);
    doc.text(lineAmount.toFixed(2), colX.amt, y + 16, { align: 'right' });

    doc.setDrawColor(225, 234, 234);
    doc.line(margin, y + rowHeight, pageWidth - margin, y + rowHeight);
    y += rowHeight;
  });

  // Totals box
  y += 18;
  const summaryX = pageWidth - margin - 210;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text('Subtotal:', summaryX, y);
  doc.text(`Rs. ${subtotal.toFixed(2)}`, colX.amt, y, { align: 'right' });

  y += 18;
  doc.text('GST (18%):', summaryX, y);
  doc.text(`Rs. ${gstAmount.toFixed(2)}`, colX.amt, y, { align: 'right' });

  y += 10;
  doc.setDrawColor(153, 197, 196);
  doc.line(summaryX, y, pageWidth - margin, y);

  y += 18;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('Grand Total:', summaryX, y);
  doc.text(`Rs. ${grandTotal.toFixed(2)}`, colX.amt, y, { align: 'right' });

  // Footer note
  y += 42;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(108, 118, 128);
  doc.text('This is a computer-generated proforma/GST invoice from Aarya Polymer.', margin, y);

  doc.save(`Aarya_Polymer_Invoice_${invoiceNo}.pdf`);
}
