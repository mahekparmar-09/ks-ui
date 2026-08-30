import { useState } from "react";
import { ArrowDown, QrCode, X, Download } from "lucide-react";
import Card from "@/components/common/Card";
import type { Translations } from "@/i18n/types";

interface Props {
  t: Translations;
  currentToken: string;
  farmerToken: string;
  farmersAhead: number;
  etaMin: number;
  etaMax: number;
}

/** A more realistic-looking SVG QR code pattern */
function QRCodeSVG() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
      {/* Top-left finder */}
      <rect x="5" y="5" width="28" height="28" rx="3" fill="#1a4d2e" />
      <rect x="9" y="9" width="20" height="20" rx="1.5" fill="white" />
      <rect x="13" y="13" width="12" height="12" rx="1" fill="#1a4d2e" />
      {/* Top-right finder */}
      <rect x="67" y="5" width="28" height="28" rx="3" fill="#1a4d2e" />
      <rect x="71" y="9" width="20" height="20" rx="1.5" fill="white" />
      <rect x="75" y="13" width="12" height="12" rx="1" fill="#1a4d2e" />
      {/* Bottom-left finder */}
      <rect x="5" y="67" width="28" height="28" rx="3" fill="#1a4d2e" />
      <rect x="9" y="71" width="20" height="20" rx="1.5" fill="white" />
      <rect x="13" y="75" width="12" height="12" rx="1" fill="#1a4d2e" />
      {/* Data modules */}
      <rect x="38" y="5" width="5" height="5" fill="#1a4d2e" />
      <rect x="46" y="5" width="5" height="5" fill="#1a4d2e" />
      <rect x="54" y="5" width="5" height="5" fill="#1a4d2e" />
      <rect x="62" y="5" width="3" height="5" fill="#1a4d2e" />
      <rect x="38" y="12" width="5" height="5" fill="#1a4d2e" />
      <rect x="50" y="12" width="8" height="5" fill="#1a4d2e" />
      <rect x="60" y="12" width="5" height="5" fill="#1a4d2e" />
      <rect x="38" y="20" width="8" height="5" fill="#1a4d2e" />
      <rect x="50" y="20" width="5" height="5" fill="#1a4d2e" />
      <rect x="58" y="20" width="8" height="5" fill="#1a4d2e" />
      <rect x="38" y="28" width="5" height="5" fill="#1a4d2e" />
      <rect x="46" y="28" width="5" height="5" fill="#1a4d2e" />
      <rect x="56" y="28" width="5" height="5" fill="#1a4d2e" />
      <rect x="63" y="28" width="4" height="5" fill="#1a4d2e" />
      <rect x="5" y="38" width="5" height="5" fill="#1a4d2e" />
      <rect x="13" y="38" width="8" height="5" fill="#1a4d2e" />
      <rect x="25" y="38" width="5" height="5" fill="#1a4d2e" />
      <rect x="38" y="38" width="5" height="5" fill="#1a4d2e" />
      <rect x="46" y="38" width="8" height="5" fill="#1a4d2e" />
      <rect x="58" y="38" width="5" height="5" fill="#1a4d2e" />
      <rect x="66" y="38" width="5" height="5" fill="#1a4d2e" />
      <rect x="75" y="38" width="5" height="5" fill="#1a4d2e" />
      <rect x="84" y="38" width="5" height="5" fill="#1a4d2e" />
      <rect x="92" y="38" width="3" height="5" fill="#1a4d2e" />
      <rect x="5" y="46" width="8" height="5" fill="#1a4d2e" />
      <rect x="16" y="46" width="5" height="5" fill="#1a4d2e" />
      <rect x="25" y="46" width="8" height="5" fill="#1a4d2e" />
      <rect x="38" y="46" width="5" height="5" fill="#1a4d2e" />
      <rect x="46" y="46" width="5" height="5" fill="#1a4d2e" />
      <rect x="55" y="46" width="8" height="5" fill="#1a4d2e" />
      <rect x="67" y="46" width="8" height="5" fill="#1a4d2e" />
      <rect x="79" y="46" width="5" height="5" fill="#1a4d2e" />
      <rect x="87" y="46" width="8" height="5" fill="#1a4d2e" />
      <rect x="5" y="54" width="5" height="5" fill="#1a4d2e" />
      <rect x="13" y="54" width="8" height="5" fill="#1a4d2e" />
      <rect x="25" y="54" width="5" height="5" fill="#1a4d2e" />
      <rect x="33" y="54" width="4" height="5" fill="#1a4d2e" />
      <rect x="42" y="54" width="5" height="5" fill="#1a4d2e" />
      <rect x="50" y="54" width="5" height="5" fill="#1a4d2e" />
      <rect x="58" y="54" width="8" height="5" fill="#1a4d2e" />
      <rect x="70" y="54" width="5" height="5" fill="#1a4d2e" />
      <rect x="79" y="54" width="8" height="5" fill="#1a4d2e" />
      <rect x="90" y="54" width="5" height="5" fill="#1a4d2e" />
      <rect x="5" y="62" width="8" height="5" fill="#1a4d2e" />
      <rect x="16" y="62" width="5" height="5" fill="#1a4d2e" />
      <rect x="25" y="62" width="8" height="5" fill="#1a4d2e" />
      <rect x="38" y="62" width="5" height="5" fill="#1a4d2e" />
      <rect x="46" y="62" width="5" height="5" fill="#1a4d2e" />
      <rect x="55" y="62" width="5" height="5" fill="#1a4d2e" />
      <rect x="63" y="62" width="4" height="5" fill="#1a4d2e" />
      <rect x="38" y="70" width="5" height="5" fill="#1a4d2e" />
      <rect x="46" y="70" width="8" height="5" fill="#1a4d2e" />
      <rect x="58" y="70" width="5" height="5" fill="#1a4d2e" />
      <rect x="67" y="70" width="5" height="5" fill="#1a4d2e" />
      <rect x="75" y="70" width="8" height="5" fill="#1a4d2e" />
      <rect x="87" y="70" width="5" height="5" fill="#1a4d2e" />
      <rect x="38" y="78" width="8" height="5" fill="#1a4d2e" />
      <rect x="50" y="78" width="5" height="5" fill="#1a4d2e" />
      <rect x="58" y="78" width="8" height="5" fill="#1a4d2e" />
      <rect x="70" y="78" width="5" height="5" fill="#1a4d2e" />
      <rect x="79" y="78" width="8" height="5" fill="#1a4d2e" />
      <rect x="38" y="86" width="5" height="5" fill="#1a4d2e" />
      <rect x="46" y="86" width="5" height="5" fill="#1a4d2e" />
      <rect x="54" y="86" width="5" height="5" fill="#1a4d2e" />
      <rect x="62" y="86" width="5" height="5" fill="#1a4d2e" />
      <rect x="70" y="86" width="5" height="5" fill="#1a4d2e" />
      <rect x="79" y="86" width="5" height="5" fill="#1a4d2e" />
      <rect x="87" y="86" width="8" height="5" fill="#1a4d2e" />
      <rect x="38" y="92" width="8" height="3" fill="#1a4d2e" />
      <rect x="50" y="92" width="5" height="3" fill="#1a4d2e" />
      <rect x="58" y="92" width="8" height="3" fill="#1a4d2e" />
      <rect x="70" y="92" width="5" height="3" fill="#1a4d2e" />
      <rect x="79" y="92" width="8" height="3" fill="#1a4d2e" />
      <rect x="90" y="92" width="5" height="3" fill="#1a4d2e" />
    </svg>
  );
}

export default function TokenCard({ t, currentToken, farmerToken, farmersAhead, etaMin, etaMax }: Props) {
  const [showQr, setShowQr] = useState(false);

  const handleDownloadReceipt = () => {
    const receiptContent = `
=================================
       KISAN SETU RECEIPT       
=================================
Token Number   : ${farmerToken}
Current Token  : ${currentToken}
Farmers Ahead  : ${farmersAhead}
Estimated Wait : ${etaMin} - ${etaMax} min

Please present this token at the centre.
=================================
    `;

    const blob = new Blob([receiptContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement("a");
    a.href = url;
    a.download = `KisanSetu_Token_${farmerToken}.txt`;
    document.body.appendChild(a);
    a.click();
    
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  return (
    <Card className="p-5 sm:p-7" as="section">
      <p className="text-center text-xs font-bold uppercase tracking-widest text-ks-text/45">
        {t.queuePage.tokenCard.currentlyServing}
      </p>
      <p className="mt-1 text-center text-2xl font-extrabold text-ks-text/70">{currentToken}</p>

      <ArrowDown className="mx-auto mt-2 h-5 w-5 text-ks-text/25" aria-hidden="true" />

      <div className="mt-2 flex flex-col items-center rounded-3xl border-2 border-dashed border-ks-gold bg-ks-gold-soft p-6 text-center sm:p-8">
        <p className="text-xs font-bold uppercase tracking-widest text-ks-green-deep/70">
          {t.queuePage.tokenCard.yourToken}
        </p>
        <p className="mt-2 text-6xl font-extrabold tracking-wide text-ks-green-deep sm:text-7xl">
          {farmerToken}
        </p>
        
        {showQr ? (
          <div className="mt-6 flex flex-col items-center animate-in fade-in zoom-in duration-300">
            <div className="relative h-40 w-40 rounded-2xl border border-black/10 bg-white p-3 shadow-sm">
              <QRCodeSVG />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white shadow-sm border border-black/8">
                  <span className="text-[10px] font-black text-ks-green-deep leading-none">KS</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setShowQr(false)}
              className="mt-4 flex items-center gap-1.5 rounded-full border border-ks-green-deep/20 bg-white px-4 py-1.5 text-xs font-bold text-ks-green-deep transition hover:bg-ks-green-deep/5"
            >
              <X className="h-3.5 w-3.5" />
              <span>Hide QR</span>
            </button>
          </div>
        ) : (
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => setShowQr(true)}
              className="flex items-center gap-1.5 rounded-full bg-ks-green-deep px-4 py-2 text-xs font-bold text-white transition hover:bg-ks-green-deep/90 shadow-sm"
            >
              <QrCode className="h-4 w-4" />
              <span>View QR Code</span>
            </button>
            <button
              onClick={handleDownloadReceipt}
              className="flex items-center gap-1.5 rounded-full border border-ks-green-deep/20 bg-white px-4 py-2 text-xs font-bold text-ks-green-deep transition hover:bg-ks-green-deep/5 shadow-sm"
            >
              <Download className="h-4 w-4" />
              <span>Download Receipt</span>
            </button>
          </div>
        )}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-ks-bg p-3.5 text-center">
          <p className="text-[11px] font-medium text-ks-text/50">{t.queuePage.tokenCard.farmersAhead}</p>
          <p className="mt-0.5 text-2xl font-extrabold text-ks-text">{farmersAhead}</p>
        </div>
        <div className="rounded-xl bg-ks-bg p-3.5 text-center">
          <p className="text-[11px] font-medium text-ks-text/50">{t.queuePage.tokenCard.estimatedWait}</p>
          <p className="mt-0.5 text-2xl font-extrabold text-ks-text">
            {etaMin}–{etaMax}
            <span className="text-sm font-semibold"> min</span>
          </p>
        </div>
      </div>
    </Card>
  );
}
