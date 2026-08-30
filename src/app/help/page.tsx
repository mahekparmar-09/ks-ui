"use client";

import { useState } from "react";
import Link from "next/link";
import AppShell from "@/components/layout/AppShell";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  HelpCircle,
  Phone,
  MessageSquare,
  Search,
  ChevronDown,
  ChevronUp,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  CalendarCheck,
  Ticket,
  Scale,
  IndianRupee,
  UserCheck,
  ExternalLink,
  Volume2,
  ShieldCheck,
} from "lucide-react";

interface FAQItem {
  id: string;
  category: "booking" | "queue" | "quality" | "payment" | "general";
  questionEn: string;
  questionHi: string;
  answerEn: string;
  answerHi: string;
}

const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    category: "booking",
    questionEn: "How do I book a procurement slot?",
    questionHi: "मैं खरीद के लिए स्लॉट कैसे बुक करूं?",
    answerEn:
      "Go to 'Book Slot' from the menu, choose your preferred Procurement Centre, select the produce and estimated quantity, pick an open date, and choose your morning or afternoon time slot. You will immediately receive a confirmed booking ID and digital token.",
    answerHi:
      "मेन्यू से 'स्लॉट बुक करें' पर जाएं, अपना नजदीकी खरीद केंद्र चुनें, अपनी उपज और अनुमानित मात्रा चुनें, तारीख और समय का स्लॉट चुनें। आपको तुरंत बुकिंग आईडी और डिजिटल टोकन मिल जाएगा।",
  },
  {
    id: "faq-2",
    category: "booking",
    questionEn: "Can I reschedule or cancel my booked slot?",
    questionHi: "क्या मैं अपना बुक किया गया स्लॉट बदल या रद्द कर सकता हूँ?",
    answerEn:
      "Yes. You can reschedule or cancel up to 2 hours before your appointment from the My Bookings section. Once cancelled, your slot is released to other farmers.",
    answerHi:
      "हाँ। आप अपने निर्धारित समय से 2 घंटे पहले तक 'मेरी बुकिंग' अनुभाग से स्लॉट को पुनर्निर्धारित या रद्द कर सकते हैं।",
  },
  {
    id: "faq-3",
    category: "queue",
    questionEn: "What should I do when my token is called?",
    questionHi: "जब मेरा टोकन पुकारा जाए तो मुझे क्या करना चाहिए?",
    answerEn:
      "When your token status changes to 'Token Called', drive your produce vehicle to the designated weighing counter indicated on your screen and present your digital token QR code to the procurement officer.",
    answerHi:
      "जब आपकी स्थिति 'टोकन पुकारा गया' हो जाए, तो अपनी उपज के वाहन को स्क्रीन पर दिखाए गए वजन काउंटर पर ले जाएं और अधिकारी को अपना डिजिटल टोकन क्यूआर कोड दिखाएं।",
  },
  {
    id: "faq-4",
    category: "queue",
    questionEn: "How is the estimated waiting time calculated?",
    questionHi: "अनुमानित प्रतीक्षा समय (ETA) की गणना कैसे की जाती है?",
    answerEn:
      "The ETA is calculated in real time based on active procurement counters, average weighment duration per farmer, and the number of vehicles currently ahead of you in the queue.",
    answerHi:
      "प्रतीक्षा समय की गणना सक्रिय काउंटरों की गति, प्रति किसान औसत तौल समय और कतार में आपसे आगे मौजूद वाहनों की संख्या के आधार पर वास्तविक समय में की जाती है।",
  },
  {
    id: "faq-5",
    category: "quality",
    questionEn: "What is the difference between AI Pre-check and Mandi Inspection?",
    questionHi: "AI प्री-चेक और मंडी निरीक्षण में क्या अंतर है?",
    answerEn:
      "The AI Produce Quality tool provides an instant preliminary grade estimate and price guide based on uploaded photos before you travel. However, the final official grade, weight, and acceptance are verified on-site by authorized APMC/procurement inspectors.",
    answerHi:
      "AI फसल गुणवत्ता टूल मंडी जाने से पहले तस्वीरों के आधार पर प्रारंभिक ग्रेड और मूल्य का अनुमान देता है। आधिकारिक ग्रेड और स्वीकृति केंद्र पर अधिकृत निरीक्षकों द्वारा भौतिक जांच के बाद ही तय की जाती है।",
  },
  {
    id: "faq-6",
    category: "payment",
    questionEn: "When and how will my procurement payment be credited?",
    questionHi: "मेरा खरीद भुगतान कब और कैसे जमा होगा?",
    answerEn:
      "Payments are processed directly via DBT (Direct Benefit Transfer - PFMS) into your registered bank account, usually within 24 to 48 business hours after weighment and final acceptance.",
    answerHi:
      "भुगतान तौल और अंतिम स्वीकृति के बाद 24 से 48 घंटों के भीतर आपके पंजीकृत बैंक खाते में प्रत्यक्ष लाभ हस्तांतरण (DBT/PFMS) के माध्यम से सीधे जमा किया जाता है।",
  },
  {
    id: "faq-7",
    category: "payment",
    questionEn: "What if my payment is delayed or shows an exception?",
    questionHi: "यदि मेरा भुगतान विलंबित हो या कोई समस्या दिखाए तो क्या करें?",
    answerEn:
      "Check your Bank Account details in your Profile. If the IFSC code or Aadhaar-bank link is pending, update it. You can also raise an instant grievance below with your Transaction Reference ID.",
    answerHi:
      "अपनी प्रोफ़ाइल में बैंक खाते का विवरण जांचें। यदि आधार-बैंक लिंक लंबित है, तो उसे अपडेट करें या नीचे दिए गए फॉर्म से अपना ट्रांजेक्शन रेफरेंस डालकर शिकायत दर्ज करें।",
  },
  {
    id: "faq-8",
    category: "general",
    questionEn: "Which documents should I carry to the procurement centre?",
    questionHi: "खरीद केंद्र पर जाते समय मुझे कौन से दस्तावेज़ साथ रखने चाहिए?",
    answerEn:
      "Carry your digital token (on your mobile or printed slip), original Aadhaar Card, 7/12 land extract/crop registration slip (if required for MSP schemes), and bank passbook copy.",
    answerHi:
      "अपना डिजिटल टोकन (मोबाइल पर या पर्ची), मूल आधार कार्ड, 7/12 भू-अभिलेख/फसल पंजीकरण रसीद और बैंक पासबुक की प्रति साथ रखें।",
  },
];

export default function HelpPage() {
  const { t, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [openFaqId, setOpenFaqId] = useState<string | null>("faq-1");

  // Grievance / Query form state
  const [ticketType, setTicketType] = useState("booking");
  const [ticketRef, setTicketRef] = useState("");
  const [ticketMessage, setTicketMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    { id: "all", labelEn: "All Topics", labelHi: "सभी विषय", icon: HelpCircle },
    { id: "booking", labelEn: "Slot Booking", labelHi: "स्लॉट बुकिंग", icon: CalendarCheck },
    { id: "queue", labelEn: "Live Queue & Token", labelHi: "लाइव कतार व टोकन", icon: Ticket },
    { id: "quality", labelEn: "Quality & Grading", labelHi: "गुणवत्ता व ग्रेडिंग", icon: Scale },
    { id: "payment", labelEn: "DBT & Payment", labelHi: "भुगतान व डीबीटी", icon: IndianRupee },
    { id: "general", labelEn: "General & Documents", labelHi: "सामान्य व दस्तावेज़", icon: UserCheck },
  ];

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory;
    const q = language === "hi" ? faq.questionHi : faq.questionEn;
    const a = language === "hi" ? faq.answerHi : faq.answerEn;
    const matchesSearch =
      searchQuery.trim() === "" ||
      q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  function handleSubmitTicket(e: React.FormEvent) {
    e.preventDefault();
    if (!ticketMessage.trim()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setTicketMessage("");
      setTicketRef("");
    }, 800);
  }

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Top Emergency & Helpline Bar */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {/* Toll-free card */}
          <div className="flex items-center gap-3.5 rounded-2xl border border-ks-green-deep/20 bg-ks-green-deep/5 p-4 shadow-sm">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ks-green-deep text-white shadow-sm">
              <Phone className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-ks-green-deep">
                {language === "hi" ? "टोल-फ्री किसान हेल्पलाइन" : "Toll-Free Kisan Helpline"}
              </p>
              <a
                href="tel:18001801551"
                className="text-lg font-black text-ks-green-deep hover:underline"
              >
                1800-180-1551
              </a>
              <p className="text-[11px] text-ks-text/60">
                {language === "hi" ? "सुबह 8:00 से शाम 6:00 (सोम-शनि)" : "8:00 AM – 6:00 PM (Mon–Sat)"}
              </p>
            </div>
          </div>

          {/* WhatsApp Support card */}
          <div className="flex items-center gap-3.5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 shadow-sm">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-sm">
              <MessageSquare className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                {language === "hi" ? "व्हाट्सएप सहायता बॉट" : "WhatsApp Support"}
              </p>
              <p className="text-base font-extrabold text-emerald-950">+91 94220 12345</p>
              <p className="text-[11px] text-emerald-700/80">
                {language === "hi" ? "24/7 तत्काल सहायता" : "24/7 Instant chatbot support"}
              </p>
            </div>
          </div>

          {/* Mandi Desk card */}
          <div className="flex items-center gap-3.5 rounded-2xl border border-ks-gold/30 bg-ks-gold-soft/70 p-4 shadow-sm">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ks-gold text-ks-green-deep shadow-sm">
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-ks-green-deep">
                {language === "hi" ? "निकटतम केंद्र सहायता" : "Nashik Mandi Help Desk"}
              </p>
              <p className="text-sm font-extrabold text-ks-green-deep">Counter #1 · Gate 1</p>
              <p className="text-[11px] text-ks-text/60">
                {language === "hi" ? "प्रभारी: श्री सुरेश शिंदे" : "Incharge: Shri Suresh Shinde"}
              </p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative rounded-2xl border border-black/5 bg-white p-2 shadow-sm">
          <div className="relative flex items-center">
            <Search className="absolute left-4 h-5 w-5 text-ks-text/40" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === "hi"
                  ? "प्रश्न या कीवर्ड खोजें (जैसे: टोकन, भुगतान, तौल, स्लॉट)..."
                  : "Search questions or topics (e.g. token, payment, weighment, slot)..."
              }
              className="w-full rounded-xl bg-transparent py-3 pl-12 pr-4 text-sm font-medium text-ks-text placeholder-ks-text/40 outline-none focus:ring-2 focus:ring-ks-green-deep/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="mr-3 rounded-full bg-black/5 px-2.5 py-1 text-xs font-bold text-ks-text/60 hover:bg-black/10"
              >
                {language === "hi" ? "साफ़ करें" : "Clear"}
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition ${
                  isSelected
                    ? "bg-ks-green-deep text-white shadow-sm"
                    : "border border-black/10 bg-white text-ks-text/75 hover:bg-ks-gold-soft hover:text-ks-green-deep"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{language === "hi" ? cat.labelHi : cat.labelEn}</span>
              </button>
            );
          })}
        </div>

        {/* Main Grid: FAQ Accordion (Left 2 cols) + Support Form (Right 1 col) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* FAQ Accordion */}
          <div className="space-y-3 lg:col-span-7">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-base font-extrabold text-ks-text sm:text-lg">
                {language === "hi" ? "अक्सर पूछे जाने वाले प्रश्न (FAQ)" : "Frequently Asked Questions"}
              </h2>
              <span className="rounded-full bg-ks-bg px-2.5 py-0.5 text-xs font-bold text-ks-text/60">
                {filteredFaqs.length} {language === "hi" ? "प्रश्न" : "items"}
              </span>
            </div>

            {filteredFaqs.length === 0 ? (
              <div className="rounded-2xl border border-black/5 bg-white p-10 text-center shadow-sm">
                <HelpCircle className="mx-auto h-10 w-10 text-ks-text/30" aria-hidden="true" />
                <p className="mt-3 text-sm font-bold text-ks-text">
                  {language === "hi" ? "कोई प्रश्न नहीं मिला" : "No matching questions found"}
                </p>
                <p className="mt-1 text-xs text-ks-text/60">
                  {language === "hi"
                    ? "कृपया अलग कीवर्ड खोजें या नीचे दिए गए फॉर्म से संपर्क करें।"
                    : "Try searching a different keyword or submit a direct query below."}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredFaqs.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  const question = language === "hi" ? faq.questionHi : faq.questionEn;
                  const answer = language === "hi" ? faq.answerHi : faq.answerEn;

                  return (
                    <div
                      key={faq.id}
                      className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition hover:border-ks-green-deep/30"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="flex w-full items-center justify-between gap-4 p-4 text-left sm:p-5"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ks-green-deep/10 text-xs font-black text-ks-green-deep">
                            Q
                          </span>
                          <span className="text-sm font-bold text-ks-text sm:text-base">{question}</span>
                        </div>
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ks-bg text-ks-text/60">
                          {isOpen ? (
                            <ChevronUp className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-4 w-4" aria-hidden="true" />
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="border-t border-black/5 bg-ks-bg/40 px-5 py-4 sm:px-6">
                          <p className="text-xs leading-relaxed text-ks-text/80 sm:text-sm">{answer}</p>
                          <div className="mt-3 flex items-center justify-between border-t border-black/5 pt-2 text-[11px] text-ks-text/50">
                            <span>
                              {language === "hi"
                                ? "क्या यह जानकारी उपयोगी थी?"
                                : "Was this answer helpful?"}
                            </span>
                            <div className="flex gap-2">
                              <button
                                type="button"
                                className="rounded-md bg-white px-2 py-0.5 font-bold text-ks-green-deep hover:bg-ks-green-leaf/20"
                              >
                                👍 {language === "hi" ? "हाँ" : "Yes"}
                              </button>
                              <button
                                type="button"
                                className="rounded-md bg-white px-2 py-0.5 font-bold text-ks-text/60 hover:bg-black/5"
                              >
                                👎 {language === "hi" ? "नहीं" : "No"}
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Audio Voice Assistant Banner */}
            <div className="flex items-center justify-between rounded-2xl border border-ks-gold/30 bg-ks-gold-soft/50 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ks-green-deep text-white">
                  <Volume2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold text-ks-green-deep">
                    {language === "hi" ? "ऑडियो सहायता (Voice Help)" : "Voice Help Assistant"}
                  </p>
                  <p className="text-[11px] text-ks-text/70">
                    {language === "hi"
                      ? "निर्देश हिंदी या स्थानीय भाषा में सुनने के लिए 1800 पर कॉल करें।"
                      : "Dial 1800 to hear step-by-step guidance in regional languages."}
                  </p>
                </div>
              </div>
              <a
                href="tel:18001801551"
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-ks-green-deep px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-ks-green-deep/90"
              >
                <span>{language === "hi" ? "कॉल करें" : "Call"}</span>
                <Phone className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Instant Grievance & Callback Request Form */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-3xl border border-black/5 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ks-green-deep text-white">
                  <Send className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-ks-text">
                    {language === "hi" ? "समस्या निवारण व शिकायत" : "Submit Query / Grievance"}
                  </h3>
                  <p className="text-xs text-ks-text/60">
                    {language === "hi"
                      ? "अधिकारी द्वारा 2 घंटे के भीतर संपर्क किया जाएगा"
                      : "Our centre officer will respond within 2 hours"}
                  </p>
                </div>
              </div>

              {submitted ? (
                <div className="mt-5 rounded-2xl bg-ks-green-deep/5 p-6 text-center border border-ks-green-deep/20">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-ks-green-deep" aria-hidden="true" />
                  <h4 className="mt-3 text-base font-extrabold text-ks-green-deep">
                    {language === "hi" ? "अनुरोध सफलतापूर्वक दर्ज हुआ!" : "Query Submitted Successfully!"}
                  </h4>
                  <p className="mt-1 text-xs text-ks-text/75 leading-relaxed">
                    {language === "hi"
                      ? "शिकायत संदर्भ संख्या #GRV-2026-9482 आपके मोबाइल पर एसएमएस द्वारा भेज दी गई है।"
                      : "Ticket reference #GRV-2026-9482 has been generated and sent to your registered mobile."}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 rounded-full bg-ks-green-deep px-5 py-2 text-xs font-bold text-white transition hover:bg-ks-green-deep/90"
                  >
                    {language === "hi" ? "अन्य प्रश्न पूछें" : "Submit Another Query"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitTicket} className="mt-5 space-y-4">
                  {/* Category Selection */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-ks-text/60">
                      {language === "hi" ? "विषय श्रेणी" : "Issue Category"}
                    </label>
                    <select
                      value={ticketType}
                      onChange={(e) => setTicketType(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-black/10 bg-ks-bg px-3.5 py-2.5 text-sm font-semibold text-ks-text outline-none focus:border-ks-green-deep focus:bg-white"
                    >
                      <option value="booking">
                        {language === "hi" ? "स्लॉट बुकिंग समस्या" : "Slot Booking Issue"}
                      </option>
                      <option value="queue">
                        {language === "hi" ? "कतार या टोकन समस्या" : "Queue / Token Status"}
                      </option>
                      <option value="weighment">
                        {language === "hi" ? "तौल या गुणवत्ता विवाद" : "Weighment or Quality Dispute"}
                      </option>
                      <option value="payment">
                        {language === "hi" ? "भुगतान विलंब / विफलता" : "Payment Delay or Failure"}
                      </option>
                      <option value="profile">
                        {language === "hi" ? "खाता या प्रोफाइल अपडेट" : "Account / Profile Update"}
                      </option>
                    </select>
                  </div>

                  {/* Optional Reference Number */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-ks-text/60">
                      {language === "hi"
                        ? "टोकन / बुकिंग आईडी (वैकल्पिक)"
                        : "Token / Booking ID (Optional)"}
                    </label>
                    <input
                      type="text"
                      value={ticketRef}
                      onChange={(e) => setTicketRef(e.target.value)}
                      placeholder={language === "hi" ? "उदा. A147 या KS-BK-00174" : "e.g. A147 or KS-BK-00174"}
                      className="mt-1.5 w-full rounded-xl border border-black/10 bg-ks-bg px-3.5 py-2.5 text-sm font-medium text-ks-text placeholder-ks-text/40 outline-none focus:border-ks-green-deep focus:bg-white"
                    />
                  </div>

                  {/* Message details */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-ks-text/60">
                      {language === "hi" ? "अपनी समस्या का विवरण दें" : "Describe Your Issue"} *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={ticketMessage}
                      onChange={(e) => setTicketMessage(e.target.value)}
                      placeholder={
                        language === "hi"
                          ? "कृपया अपनी समस्या संक्षेप में लिखें..."
                          : "Please provide brief details of what you need help with..."
                      }
                      className="mt-1.5 w-full rounded-xl border border-black/10 bg-ks-bg px-3.5 py-2.5 text-sm font-medium text-ks-text placeholder-ks-text/40 outline-none focus:border-ks-green-deep focus:bg-white resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting || !ticketMessage.trim()}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-ks-green-deep py-3 text-sm font-bold text-white shadow-sm transition hover:bg-ks-green-deep/90 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>{language === "hi" ? "दर्ज हो रहा है..." : "Submitting..."}</span>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>{language === "hi" ? "अनुरोध दर्ज करें" : "Submit Help Request"}</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Procurement Centre Timings & Guidelines Card */}
            <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 border-b border-black/5 pb-3">
                <Clock className="h-4 w-4 text-ks-green-deep" aria-hidden="true" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-ks-text/70">
                  {language === "hi" ? "मंडी संचालन समय व नियम" : "Mandi Hours & Guidelines"}
                </h4>
              </div>
              <ul className="mt-3 space-y-2 text-xs text-ks-text/75">
                <li className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-ks-green-deep mt-1.5 shrink-0" />
                  <span>
                    <strong>{language === "hi" ? "गेट चेक-इन समय:" : "Gate Check-In:"}</strong> 08:30 AM –
                    04:30 PM
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-ks-green-deep mt-1.5 shrink-0" />
                  <span>
                    <strong>{language === "hi" ? "तौल व खरीद काउंटर:" : "Weighing Counters:"}</strong> 09:00 AM
                    – 05:30 PM
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-ks-green-deep mt-1.5 shrink-0" />
                  <span>
                    <strong>{language === "hi" ? "दस्तावेज़ सहायता:" : "Farmer Document Desk:"}</strong> Counter
                    1, Main Entrance
                  </span>
                </li>
              </ul>
              <div className="mt-3 pt-3 border-t border-black/5 flex items-center justify-between text-[11px] text-ks-text/55">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  {language === "hi" ? "प्रमाणित किसान सेवा" : "Verified Kisan Help"}
                </span>
                <Link href="/" className="font-bold text-ks-green-deep hover:underline">
                  {language === "hi" ? "मुख्य पृष्ठ" : "Back to Home"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
