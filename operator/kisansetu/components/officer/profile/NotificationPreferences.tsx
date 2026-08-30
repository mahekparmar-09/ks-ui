'use client';

import React, { useState } from 'react';
import { OfficerProfile } from '../../../types/officerTypes';

interface NotificationPreferencesProps {
  initialPrefs: OfficerProfile['preferences'];
  onSavePreferences: (prefs: OfficerProfile['preferences']) => void;
}

export const NotificationPreferences: React.FC<NotificationPreferencesProps> = ({
  initialPrefs,
  onSavePreferences,
}) => {
  const [language, setLanguage] = useState<OfficerProfile['preferences']['language']>(initialPrefs.language);
  const [audioAlerts, setAudioAlerts] = useState<boolean>(initialPrefs.audioAlerts);
  const [smsNotifications, setSmsNotifications] = useState<boolean>(initialPrefs.smsNotifications);
  const [highBacklogWarning, setHighBacklogWarning] = useState<boolean>(initialPrefs.highBacklogWarning);
  const [emailSummary, setEmailSummary] = useState<boolean>(initialPrefs.emailSummary);
  const [savedToast, setSavedToast] = useState<boolean>(false);
  const [showLogoutModal, setShowLogoutModal] = useState<boolean>(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSavePreferences({
      language,
      audioAlerts,
      smsNotifications,
      highBacklogWarning,
      emailSummary,
    });
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  const handleConfirmLogout = () => {
    setShowLogoutModal(false);
    window.location.href = '/officer';
  };

  return (
    <div className="space-y-6">
      {savedToast && (
        <div className="rounded-xl bg-emerald-800 text-white p-3.5 text-xs font-semibold flex items-center justify-between shadow-lg animate-in slide-in-from-top-2">
          <span>✓ Profile settings and preferences updated successfully!</span>
          <button onClick={() => setSavedToast(false)} className="text-emerald-200 hover:text-white">✕</button>
        </div>
      )}

      {/* Main Settings Card */}
      <div className="rounded-3xl border border-gray-200/90 bg-white p-6 shadow-xs">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF3D6] text-lg text-[#176B3A]">
              ⚙️
            </span>
            <div>
              <h3 className="text-sm font-bold text-gray-900">Officer Portal Preferences & Notifications</h3>
              <p className="text-xs text-gray-500">Configure language, audio alerts, and SMS notifications</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSave} className="mt-5 space-y-6 text-xs">
          {/* Language Selection */}
          <div>
            <label className="block text-xs font-bold text-gray-800 mb-2">
              Preferred Console Language
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { code: 'en', name: 'English', sub: 'Standard Mandi Console' },
                { code: 'hi', name: 'हिन्दी (Hindi)', sub: 'राज्य कृषि विपणन बोर्ड' },
                { code: 'pa', name: 'ਪੰਜਾਬੀ (Punjabi)', sub: 'ਖੇਤੀਬਾੜੀ ਖਰੀਦ ਪ੍ਰਣਾਲੀ' },
              ].map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code as any)}
                  className={`rounded-2xl p-3.5 text-left border transition-all ${
                    language === lang.code
                      ? 'border-2 border-[#176B3A] bg-[#FFF3D6]/50 shadow-xs'
                      : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <p className="font-extrabold text-sm text-gray-900">{lang.name}</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">{lang.sub}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Toggle Switches */}
          <div className="divide-y divide-gray-100 rounded-2xl border border-gray-200 bg-gray-50/50 p-4 space-y-4">
            {/* Audio chime */}
            <div className="flex items-center justify-between pt-2">
              <div>
                <p className="font-bold text-gray-900">Audio Chime on Token Call</p>
                <p className="text-gray-500 text-[11px]">
                  Play alert sound when calling or announcing a token on the PA desk
                </p>
              </div>
              <input
                type="checkbox"
                checked={audioAlerts}
                onChange={(e) => setAudioAlerts(e.target.checked)}
                className="h-5 w-5 rounded text-[#176B3A] focus:ring-[#176B3A] cursor-pointer"
              />
            </div>

            {/* High Backlog Alert */}
            <div className="flex items-center justify-between pt-4">
              <div>
                <p className="font-bold text-gray-900">High Yard Backlog Warnings</p>
                <p className="text-gray-500 text-[11px]">
                  Display alert banner when yard wait time exceeds 25 minutes
                </p>
              </div>
              <input
                type="checkbox"
                checked={highBacklogWarning}
                onChange={(e) => setHighBacklogWarning(e.target.checked)}
                className="h-5 w-5 rounded text-[#176B3A] focus:ring-[#176B3A] cursor-pointer"
              />
            </div>

            {/* SMS Notifications */}
            <div className="flex items-center justify-between pt-4">
              <div>
                <p className="font-bold text-gray-900">Emergency SMS Alerts to Registered Mobile</p>
                <p className="text-gray-500 text-[11px]">
                  Receive urgent notices regarding MSP updates and weighbridge maintenance
                </p>
              </div>
              <input
                type="checkbox"
                checked={smsNotifications}
                onChange={(e) => setSmsNotifications(e.target.checked)}
                className="h-5 w-5 rounded text-[#176B3A] focus:ring-[#176B3A] cursor-pointer"
              />
            </div>

            {/* Email Digest */}
            <div className="flex items-center justify-between pt-4">
              <div>
                <p className="font-bold text-gray-900">Daily EOD Procurement Digest Email</p>
                <p className="text-gray-500 text-[11px]">
                  Receive official day-end PDF summary of all approved lots and DBT totals
                </p>
              </div>
              <input
                type="checkbox"
                checked={emailSummary}
                onChange={(e) => setEmailSummary(e.target.checked)}
                className="h-5 w-5 rounded text-[#176B3A] focus:ring-[#176B3A] cursor-pointer"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="rounded-xl bg-[#176B3A] px-6 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#12582F] active:scale-98 transition-all"
            >
              Save Preferences
            </button>
          </div>
        </form>
      </div>

      {/* Account Security & Active Session */}
      <div className="rounded-3xl border border-gray-200/90 bg-white p-6 shadow-xs">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-100 text-lg text-gray-700">
              🔒
            </span>
            <div>
              <h3 className="text-sm font-bold text-gray-900">Security, Device Session & Officer Logout</h3>
              <p className="text-xs text-gray-500">Device terminal authentication and cryptographic credentials</p>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="rounded-2xl bg-gray-50 p-4 border border-gray-200">
            <p className="font-bold text-gray-900">Terminal Authentication</p>
            <p className="text-gray-600 mt-0.5">Device ID: <strong className="font-mono text-gray-900">APMC-KRN-DESK-02</strong></p>
            <p className="text-gray-600 mt-0.5">IP Address: <span className="font-mono">10.14.88.42 (Mandi Secure LAN)</span></p>
            <p className="text-emerald-700 font-semibold mt-1">✓ Digital Certificate Valid</p>
          </div>

          <div className="rounded-2xl bg-gray-50 p-4 border border-gray-200 flex flex-col justify-between">
            <div>
              <p className="font-bold text-gray-900">Active Shift Session</p>
              <p className="text-gray-600 mt-0.5">Logged in: 07:45 AM (Today)</p>
              <p className="text-gray-500 text-[11px]">Auto session timeout: 8 hours</p>
            </div>
            <button
              type="button"
              onClick={() => setShowLogoutModal(true)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-rose-700 transition-colors"
            >
              <span>🚪</span>
              <span>Logout Current Session</span>
            </button>
          </div>
        </div>
      </div>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl text-gray-900">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-2xl text-rose-600">
              🚪
            </div>
            <h3 className="mt-4 text-base font-bold text-gray-900">Confirm Officer Logout?</h3>
            <p className="mt-1 text-xs text-gray-600 leading-relaxed">
              Are you sure you want to end your active inspection shift at Counter #02? Please ensure all active weighments are saved.
            </p>

            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 rounded-xl border border-gray-300 bg-white py-2 text-xs font-bold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmLogout}
                className="flex-1 rounded-xl bg-rose-600 py-2 text-xs font-bold text-white shadow-md hover:bg-rose-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
