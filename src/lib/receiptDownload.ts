import type { PaymentHistoryItem } from "@/types/history";
import type { FarmerProfileData } from "@/data/mockHistoryData";

export function generateReceiptContent(
  payment: PaymentHistoryItem,
  profile?: FarmerProfileData,
  language: "en" | "hi" = "en"
): string {
  const farmerName = profile?.name || "Ramesh Kumar";
  const mobile = profile?.mobile || "+91 98765 43210";
  const location = profile ? `${profile.village}, ${profile.tehsil}, ${profile.district}, ${profile.state}` : "Nashik, Maharashtra";
  const produce = language === "hi" ? `${payment.produceNameHi} (${payment.produceNameEn})` : payment.produceNameEn;
  const dateStr = payment.date;
  const amountStr = `₹${payment.amount.toLocaleString("en-IN")}.00`;

  return `================================================================
               KISANSETU e-PROCUREMENT PORTAL
           Government APMC Direct Payment Receipt
================================================================
Receipt Number    : RCP-${payment.transactionRef}
Transaction Ref   : ${payment.transactionRef}
Procurement ID    : ${payment.procurementId}
Issue Date        : ${dateStr}
----------------------------------------------------------------
FARMER INFORMATION:
Farmer Name       : ${farmerName}
Mobile Number     : ${mobile}
Registered Address: ${location}
----------------------------------------------------------------
PROCUREMENT TRANSACTION:
Procurement Centre: Nashik Procurement Centre
Produce Item      : ${produce}
Payment Status    : ${payment.status}
Payment Mode      : ${payment.paymentMode || "Direct Bank Transfer (DBT - PFMS)"}
Bank Account      : ${payment.bankAccountMasked || "State Bank of India (••• 4892)"}
----------------------------------------------------------------
FINANCIAL SETTLEMENT:
Total Amount Paid : ${amountStr}
Tax Deductions    : ₹0.00
Net Credited      : ${amountStr}
----------------------------------------------------------------
Digital Stamp     : VALIDATED & CERTIFIED BY APMC KISANSETU
Payment Gateway   : PFMS / DBT Direct Treasury Transfer
Support Helpline  : 1800-180-1551 (Toll-Free)
================================================================
      Thank you for empowering Indian Agriculture via KisanSetu!
`;
}

export function downloadPaymentReceipt(
  payment: PaymentHistoryItem,
  profile?: FarmerProfileData,
  language: "en" | "hi" = "en"
) {
  if (typeof window === "undefined") return;

  const content = generateReceiptContent(payment, profile, language);
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `KisanSetu-Receipt-${payment.transactionRef}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function printPaymentReceipt(
  payment: PaymentHistoryItem,
  profile?: FarmerProfileData,
  language: "en" | "hi" = "en"
) {
  if (typeof window === "undefined") return;

  const farmerName = profile?.name || "Ramesh Kumar";
  const mobile = profile?.mobile || "+91 98765 43210";
  const location = profile ? `${profile.village}, ${profile.tehsil}, ${profile.district}, ${profile.state}` : "Nashik, Maharashtra";
  const produce = language === "hi" ? `${payment.produceNameHi} (${payment.produceNameEn})` : payment.produceNameEn;
  const dateStr = payment.date;
  const amountStr = `₹${payment.amount.toLocaleString("en-IN")}`;

  const printWindow = window.open("", "_blank", "width=600,height=700");
  if (!printWindow) {
    downloadPaymentReceipt(payment, profile, language);
    return;
  }

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>KisanSetu Receipt - ${payment.transactionRef}</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 24px; color: #1e293b; }
          .header { text-align: center; border-bottom: 2px solid #166534; padding-bottom: 12px; margin-bottom: 16px; }
          .title { font-size: 20px; font-weight: 800; color: #166534; margin: 0; }
          .subtitle { font-size: 12px; color: #64748b; margin-top: 4px; }
          .badge { display: inline-block; background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-weight: bold; font-size: 11px; margin-top: 8px; }
          .section { margin-bottom: 16px; font-size: 13px; }
          .section-title { font-size: 11px; font-weight: 800; text-transform: uppercase; color: #64748b; margin-bottom: 6px; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; }
          .row { display: flex; justify-content: space-between; margin-bottom: 6px; }
          .label { color: #64748b; }
          .value { font-weight: 700; text-align: right; }
          .amount-box { background: #fef9c3; border: 1px solid #fef08a; border-radius: 12px; padding: 12px; margin: 16px 0; text-align: center; }
          .amount-val { font-size: 24px; font-weight: 900; color: #166534; }
          .footer { text-align: center; font-size: 11px; color: #94a3b8; margin-top: 24px; border-top: 1px dashed #cbd5e1; padding-top: 12px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1 class="title">🌾 KisanSetu Procurement Portal</h1>
          <p class="subtitle">Official APMC e-Procurement Payment Receipt</p>
          <span class="badge">✓ PFMS / DBT PAYMENT VERIFIED</span>
        </div>

        <div class="section">
          <div class="section-title">Receipt Reference</div>
          <div class="row"><span class="label">Receipt No:</span><span class="value">RCP-${payment.transactionRef}</span></div>
          <div class="row"><span class="label">Transaction Ref:</span><span class="value">${payment.transactionRef}</span></div>
          <div class="row"><span class="label">Procurement ID:</span><span class="value">${payment.procurementId}</span></div>
          <div class="row"><span class="label">Date & Time:</span><span class="value">${dateStr}</span></div>
        </div>

        <div class="section">
          <div class="section-title">Farmer Details</div>
          <div class="row"><span class="label">Farmer Name:</span><span class="value">${farmerName}</span></div>
          <div class="row"><span class="label">Mobile:</span><span class="value">${mobile}</span></div>
          <div class="row"><span class="label">Location:</span><span class="value">${location}</span></div>
        </div>

        <div class="section">
          <div class="section-title">Procurement & Payment Summary</div>
          <div class="row"><span class="label">Produce:</span><span class="value">${produce}</span></div>
          <div class="row"><span class="label">Centre:</span><span class="value">Nashik Procurement Centre</span></div>
          <div class="row"><span class="label">Payment Mode:</span><span class="value">${payment.paymentMode || "Direct Bank Transfer"}</span></div>
          <div class="row"><span class="label">Account:</span><span class="value">${payment.bankAccountMasked || "State Bank of India (••• 4892)"}</span></div>
        </div>

        <div class="amount-box">
          <div style="font-size: 12px; font-weight: bold; color: #166534;">Total Amount Paid</div>
          <div class="amount-val">${amountStr}</div>
        </div>

        <div class="footer">
          <p>Digitally generated receipt • KisanSetu National Mandi Gateway</p>
          <p>Helpline: 1800-180-1551 (Toll-Free)</p>
        </div>

        <script>
          window.onload = function() {
            window.print();
          }
        </script>
      </body>
    </html>
  `);
  printWindow.document.close();
}
