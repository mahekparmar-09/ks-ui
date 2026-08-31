"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import AppShell from "@/components/layout/AppShell";
import { useLanguage } from "@/i18n/LanguageContext";
import { type FarmerProfileData, MOCK_PROFILE } from "@/data/mockHistoryData";
import {
  User, Phone, MapPin, Languages, Bell, Shield, ChevronRight,
  CheckCircle2, LogOut, Pencil, LifeBuoy, X, Check, Save,
} from "lucide-react";

const PROFILE_STORAGE_KEY = "kisansetu-profile-data";

export default function ProfilePage() {
  const { t, language, setLanguage } = useLanguage();

  // Profile data state — starts null until loaded from localStorage
  const [profile, setProfile] = useState<FarmerProfileData | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editFormData, setEditFormData] = useState<FarmerProfileData | null>(null);

  // Notification preferences state
  const [notifPrefs, setNotifPrefs] = useState<FarmerProfileData["notifications"]>({
    bookingUpdates: true,
    queueUpdates: true,
    procurementUpdates: true,
    paymentUpdates: true,
  });

  // Feedback banners
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);
  const [notifSaveSuccessMsg, setNotifSaveSuccessMsg] = useState<string | null>(null);

  // Load registered user's profile from localStorage
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(PROFILE_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as FarmerProfileData;
        setProfile(parsed);
        setEditFormData(parsed);
        setNotifPrefs(parsed.notifications);
      } else {
        setProfile(MOCK_PROFILE);
        setEditFormData(MOCK_PROFILE);
        setNotifPrefs(MOCK_PROFILE.notifications);
      }
    } catch {
      setProfile(MOCK_PROFILE);
      setEditFormData(MOCK_PROFILE);
      setNotifPrefs(MOCK_PROFILE.notifications);
    }
  }, []);

  function handleStartEdit() {
    if (!profile) return;
    setEditFormData({ ...profile });
    setIsEditing(true);
    setSaveSuccessMsg(null);
  }

  function handleCancelEdit() {
    if (!profile) return;
    setEditFormData({ ...profile });
    setIsEditing(false);
  }

  function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    if (!editFormData) return;
    const updated: FarmerProfileData = {
      ...editFormData,
      notifications: notifPrefs,
    };
    setProfile(updated);
    setEditFormData(updated);
    setIsEditing(false);

    // Persist
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }

    // Sync global language if changed
    if (updated.preferredLanguage !== language) {
      setLanguage(updated.preferredLanguage);
    }

    setSaveSuccessMsg(
      language === "hi"
        ? "प्रोफ़ाइल सफलतापूर्वक अपडेट हो गई!"
        : "Profile updated successfully!"
    );
    setTimeout(() => setSaveSuccessMsg(null), 4000);
  }

  function handleSaveNotifications() {
    if (!profile) return;
    const updated: FarmerProfileData = {
      ...profile,
      notifications: notifPrefs,
    };
    setProfile(updated);

    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }

    setNotifSaveSuccessMsg(
      language === "hi"
        ? "सूचना प्राथमिकताएं सुरक्षित की गईं!"
        : "Notification preferences saved successfully!"
    );
    setTimeout(() => setNotifSaveSuccessMsg(null), 4000);
  }

  // Show a loading skeleton if profile hasn't been read from localStorage yet
  if (!profile) {
    return (
      <AppShell>
        <div className="space-y-4 animate-pulse">
          <div className="h-32 rounded-2xl bg-black/5" />
          <div className="h-48 rounded-2xl bg-black/5" />
        </div>
      </AppShell>
    );
  }

  const fields: { icon: React.ElementType; label: string; value: string }[] = [
    { icon: User, label: t.profilePage.fields.name, value: profile.name },
    { icon: Phone, label: t.profilePage.fields.mobile, value: profile.mobile },
    { icon: MapPin, label: t.profilePage.fields.village, value: profile.village },
    { icon: MapPin, label: t.profilePage.fields.tehsil, value: profile.tehsil },
    { icon: MapPin, label: t.profilePage.fields.district, value: `${profile.district}, ${profile.state}` },
    {
      icon: Languages,
      label: t.profilePage.fields.preferredLanguage,
      value: profile.preferredLanguage === "hi" ? "हिंदी (Hindi)" : "English",
    },
  ];

  const notifItems: { key: keyof typeof notifPrefs; label: string }[] = [
    { key: "bookingUpdates", label: language === "hi" ? "बुकिंग अपडेट" : "Booking Updates" },
    { key: "queueUpdates", label: language === "hi" ? "कतार अपडेट" : "Queue Updates" },
    { key: "procurementUpdates", label: language === "hi" ? "खरीद अपडेट" : "Procurement Updates" },
    { key: "paymentUpdates", label: language === "hi" ? "भुगतान अपडेट" : "Payment Updates" },
  ];

  return (
    <AppShell>
      <div className="space-y-5">
        {/* Success Alert Banner */}
        {saveSuccessMsg && (
          <div className="flex items-center gap-2.5 rounded-2xl border border-ks-green-deep/20 bg-ks-green-deep/10 px-4 py-3 text-sm font-bold text-ks-green-deep animate-fadeIn">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-ks-green-deep" aria-hidden="true" />
            <span>{saveSuccessMsg}</span>
          </div>
        )}

        {/* Profile Card (View Mode vs Edit Mode) */}
        <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm sm:p-6 transition-all">
          {!isEditing ? (
            /* VIEW MODE */
            <div>
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div className="relative">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-ks-green-deep to-ks-green-deep/70 text-3xl font-black text-white shadow-md">
                    {profile.name.charAt(0)}
                  </div>
                  <button
                    type="button"
                    onClick={handleStartEdit}
                    aria-label={t.profilePage.editProfile}
                    className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-ks-gold shadow-sm transition hover:bg-ks-gold/80"
                  >
                    <Pencil className="h-3.5 w-3.5 text-ks-green-deep" aria-hidden="true" />
                  </button>
                </div>
                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h2 className="text-xl font-extrabold text-ks-text">{profile.name}</h2>
                  <p className="text-sm text-ks-text/60">{profile.mobile}</p>
                  <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-ks-green-leaf/15 px-2.5 py-0.5 text-[11px] font-bold text-ks-green-deep">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    {language === "hi" ? "सत्यापित किसान" : "Verified Farmer"}
                  </span>
                </div>
              </div>

              {/* Readonly Fields */}
              <div className="mt-5 space-y-3.5 border-t border-black/5 pt-5">
                {fields.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-ks-green-deep" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-ks-text/50">{label}</p>
                      <p className="text-sm font-bold text-ks-text">{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Edit button */}
              <button
                type="button"
                onClick={handleStartEdit}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-ks-green-deep py-3 text-sm font-bold text-white shadow-sm transition hover:bg-ks-green-deep/90 active:scale-[0.99]"
              >
                <Pencil className="h-4 w-4" aria-hidden="true" />
                <span>{t.profilePage.editProfile}</span>
              </button>
            </div>
          ) : editFormData ? (
            /* EDIT FORM MODE */
            <form onSubmit={handleSaveProfile} className="space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-black/5 pb-3">
                <div className="flex items-center gap-2">
                  <Pencil className="h-4 w-4 text-ks-green-deep" />
                  <h3 className="text-base font-extrabold text-ks-text">
                    {language === "hi" ? "प्रोफ़ाइल संपादित करें" : "Edit Profile Information"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="rounded-full p-1 text-ks-text/40 hover:bg-black/5 hover:text-ks-text"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Name Field */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ks-text/60">
                  {t.profilePage.fields.name} *
                </label>
                <input
                  type="text"
                  required
                  value={editFormData.name}
                  onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-black/15 bg-ks-bg px-3.5 py-2.5 text-sm font-semibold text-ks-text outline-none focus:border-ks-green-deep focus:bg-white focus:ring-2 focus:ring-ks-green-deep/10"
                />
              </div>

              {/* Mobile Number */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ks-text/60">
                  {t.profilePage.fields.mobile} *
                </label>
                <input
                  type="tel"
                  required
                  value={editFormData.mobile}
                  onChange={(e) => setEditFormData({ ...editFormData, mobile: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-black/15 bg-ks-bg px-3.5 py-2.5 text-sm font-semibold text-ks-text outline-none focus:border-ks-green-deep focus:bg-white focus:ring-2 focus:ring-ks-green-deep/10"
                />
              </div>

              {/* Village & Tehsil Grid */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ks-text/60">
                    {t.profilePage.fields.village} *
                  </label>
                  <input
                    type="text"
                    required
                    value={editFormData.village}
                    onChange={(e) => setEditFormData({ ...editFormData, village: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-black/15 bg-ks-bg px-3.5 py-2.5 text-sm font-semibold text-ks-text outline-none focus:border-ks-green-deep focus:bg-white focus:ring-2 focus:ring-ks-green-deep/10"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ks-text/60">
                    {t.profilePage.fields.tehsil} *
                  </label>
                  <input
                    type="text"
                    required
                    value={editFormData.tehsil}
                    onChange={(e) => setEditFormData({ ...editFormData, tehsil: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-black/15 bg-ks-bg px-3.5 py-2.5 text-sm font-semibold text-ks-text outline-none focus:border-ks-green-deep focus:bg-white focus:ring-2 focus:ring-ks-green-deep/10"
                  />
                </div>
              </div>

              {/* District & State Grid */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ks-text/60">
                    {t.profilePage.fields.district} *
                  </label>
                  <input
                    type="text"
                    required
                    value={editFormData.district}
                    onChange={(e) => setEditFormData({ ...editFormData, district: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-black/15 bg-ks-bg px-3.5 py-2.5 text-sm font-semibold text-ks-text outline-none focus:border-ks-green-deep focus:bg-white focus:ring-2 focus:ring-ks-green-deep/10"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ks-text/60">
                    {language === "hi" ? "राज्य (State)" : "State"} *
                  </label>
                  <input
                    type="text"
                    required
                    value={editFormData.state}
                    onChange={(e) => setEditFormData({ ...editFormData, state: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-black/15 bg-ks-bg px-3.5 py-2.5 text-sm font-semibold text-ks-text outline-none focus:border-ks-green-deep focus:bg-white focus:ring-2 focus:ring-ks-green-deep/10"
                  />
                </div>
              </div>

              {/* Preferred Language */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ks-text/60">
                  {t.profilePage.fields.preferredLanguage}
                </label>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setEditFormData({ ...editFormData, preferredLanguage: "hi" })}
                    className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-bold transition ${editFormData.preferredLanguage === "hi"
                      ? "border-ks-green-deep bg-ks-green-deep text-white shadow-sm"
                      : "border-black/10 bg-ks-bg text-ks-text hover:bg-black/5"
                      }`}
                  >
                    <span>🇮🇳 हिंदी (Hindi)</span>
                    {editFormData.preferredLanguage === "hi" && <Check className="h-4 w-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditFormData({ ...editFormData, preferredLanguage: "en" })}
                    className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-bold transition ${editFormData.preferredLanguage === "en"
                      ? "border-ks-green-deep bg-ks-green-deep text-white shadow-sm"
                      : "border-black/10 bg-ks-bg text-ks-text hover:bg-black/5"
                      }`}
                  >
                    <span>English</span>
                    {editFormData.preferredLanguage === "en" && <Check className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Form Action Buttons */}
              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="flex-1 rounded-xl border border-black/15 bg-white py-3 text-sm font-bold text-ks-text transition hover:bg-ks-bg active:scale-[0.99]"
                >
                  {language === "hi" ? "रद्द करें" : "Cancel"}
                </button>
                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-ks-green-deep py-3 text-sm font-bold text-white shadow-sm transition hover:bg-ks-green-deep/90 active:scale-[0.99]"
                >
                  <Save className="h-4 w-4" />
                  <span>{t.profilePage.saveChanges}</span>
                </button>
              </div>
            </form>
          ) : null}
        </div>

        {/* Notification preferences */}
        <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
          {notifSaveSuccessMsg && (
            <div className="mb-4 flex items-center gap-2 rounded-xl border border-ks-green-deep/20 bg-ks-green-deep/10 px-3.5 py-2 text-xs font-bold text-ks-green-deep animate-fadeIn">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-ks-green-deep" />
              <span>{notifSaveSuccessMsg}</span>
            </div>
          )}

          <div className="flex items-center gap-2 mb-4">
            <Bell className="h-4 w-4 text-ks-green-deep" aria-hidden="true" />
            <h3 className="text-sm font-bold text-ks-text">
              {language === "hi" ? "सूचना प्राथमिकताएं" : "Notification Preferences"}
            </h3>
          </div>
          <ul className="space-y-4">
            {notifItems.map(({ key, label }) => (
              <li key={key} className="flex items-center justify-between">
                <span className="text-sm font-semibold text-ks-text">{label}</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={notifPrefs[key]}
                  onClick={() => setNotifPrefs((p) => ({ ...p, [key]: !p[key] }))}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${notifPrefs[key] ? "bg-ks-green-deep" : "bg-black/20"
                    }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${notifPrefs[key] ? "translate-x-5" : "translate-x-0"
                      }`}
                  />
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={handleSaveNotifications}
            className="mt-5 w-full rounded-xl bg-ks-green-deep py-3 text-sm font-bold text-white shadow-sm transition hover:bg-ks-green-deep/90 active:scale-[0.99]"
          >
            {t.profilePage.saveChanges}
          </button>
        </div>

        {/* Settings links */}
        <div className="rounded-2xl border border-black/5 bg-white shadow-sm overflow-hidden">
          <div className="border-b border-black/5 px-5 py-3">
            <h3 className="text-sm font-bold text-ks-text/70">{t.profilePage.settingsHeading}</h3>
          </div>
          <ul className="divide-y divide-black/5">
            {[
              { icon: Languages, label: t.profilePage.settings.language, href: "#", onClick: () => setLanguage(language === "en" ? "hi" : "en") },
              { icon: Bell, label: t.profilePage.settings.notifications, href: "/notifications" },
              { icon: LifeBuoy, label: t.profilePage.settings.helpFaq, href: "/help" },
            ].map(({ icon: Icon, label, href, onClick }) => (
              <li key={label}>
                {onClick ? (
                  <button
                    type="button"
                    onClick={onClick}
                    className="flex w-full items-center gap-3 px-5 py-4 text-left text-sm font-semibold text-ks-text transition hover:bg-ks-bg"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-ks-green-deep" aria-hidden="true" />
                    <span className="flex-1">{label}</span>
                    <span className="text-xs font-bold text-ks-green-deep mr-1">
                      {language === "hi" ? "हिंदी" : "English"}
                    </span>
                    <ChevronRight className="h-4 w-4 text-ks-text/30" aria-hidden="true" />
                  </button>
                ) : (
                  <Link
                    href={href}
                    className="flex items-center gap-3 px-5 py-4 text-sm font-semibold text-ks-text transition hover:bg-ks-bg"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-ks-green-deep" aria-hidden="true" />
                    <span className="flex-1">{label}</span>
                    <ChevronRight className="h-4 w-4 text-ks-text/30" aria-hidden="true" />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Security */}
        <div className="rounded-2xl border border-black/5 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 text-xs text-ks-text/60">
            <Shield className="h-4 w-4 text-ks-green-deep shrink-0" aria-hidden="true" />
            <span>
              {language === "hi"
                ? "आपका डेटा KisanSetu द्वारा सुरक्षित है। OTP से लॉगिन सत्यापित।"
                : "Your data is secured by KisanSetu. Login verified via OTP."}
            </span>
          </div>
        </div>

        {/* Log out */}
        <Link
          href="/"
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-200 bg-red-50 py-4 text-sm font-bold text-red-600 transition hover:bg-red-100 active:scale-[0.99]"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span>{t.profilePage.logout}</span>
        </Link>
      </div>
    </AppShell>
  );
}
