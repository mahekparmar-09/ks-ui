'use client';

import React, { useState } from 'react';
import { mockOfficerProfile } from '../../../data/mockOfficer';

const LANGUAGES = ['English', 'हिंदी', 'मराठी'];

export default function ProfilePage() {
  const officer = mockOfficerProfile;
  const [language, setLanguage] = useState(officer.language);
  const [prefs, setPrefs] = useState({ ...officer.preferences });
  const [saved, setSaved] = useState(false);
  const [showLogout, setShowLogout] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const togglePref = (key: keyof typeof prefs) => {
    setPrefs(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const profileFields = [
    ['Officer Name', officer.name],
    ['Officer ID', officer.officerId],
    ['Role', officer.role],
    ['Assigned Centre', officer.assignedCentre],
    ['Location', officer.location],
    ['Mobile', officer.mobile],
    ['Email', officer.email],
  ];

  const prefItems: { key: keyof typeof prefs; label: string }[] = [
    { key: 'queueAlerts', label: 'Queue Alerts' },
    { key: 'equipmentAlerts', label: 'Equipment Alerts' },
    { key: 'supervisorMessages', label: 'Supervisor Messages' },
    { key: 'systemNotifications', label: 'System Notifications' },
  ];

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-[#176B3A]">Officer Profile</h1>
        <p className="mt-1 text-sm text-gray-500">View and manage your account information and preferences.</p>
      </div>

      {/* Profile Card + Settings Row */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Officer Info Card */}
        <div className="lg:col-span-2 rounded-[20px] border border-gray-100 bg-white p-6 shadow-xs">
          {/* Avatar Row */}
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-50">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#176B3A]/10 text-2xl font-bold text-[#176B3A]">
              RP
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900">{officer.name}</p>
              <p className="text-sm text-gray-500">{officer.role}</p>
              <div className="flex items-center gap-2 mt-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
                </span>
                <span className="text-xs font-semibold text-emerald-700">On Shift</span>
              </div>
            </div>
          </div>

          {/* Profile Fields */}
          <div className="space-y-0">
            {profileFields.map(([label, value]) => (
              <div key={label} className="flex justify-between py-3.5 border-b border-gray-50 text-sm">
                <span className="text-gray-500 font-medium">{label}</span>
                <span className="font-semibold text-gray-900 text-right">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Notification Preferences */}
        <div className="space-y-4">
          <div className="rounded-[20px] border border-gray-100 bg-white p-6 shadow-xs">
            <h2 className="font-bold text-gray-900 mb-4">Notification Preferences</h2>
            <div className="space-y-3">
              {prefItems.map(({ key, label }) => (
                <div key={key} className="flex items-center justify-between py-1">
                  <span className="text-sm font-medium text-gray-700">{label}</span>
                  <button
                    onClick={() => togglePref(key)}
                    className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none ${prefs[key] ? 'bg-[#176B3A]' : 'bg-gray-200'}`}
                    role="switch"
                    aria-checked={prefs[key]}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 ease-in-out ${prefs[key] ? 'translate-x-5' : 'translate-x-0'}`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Account Settings */}
          <div className="rounded-[20px] border border-gray-100 bg-white p-6 shadow-xs">
            <h2 className="font-bold text-gray-900 mb-4">Account Settings</h2>

            <div className="mb-4">
              <label className="text-xs font-medium text-gray-500 block mb-2">Preferred Language</label>
              <div className="flex flex-wrap gap-2">
                {LANGUAGES.map(lang => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${language === lang ? 'bg-[#176B3A] border-[#176B3A] text-white' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 text-sm border-t border-gray-50 pt-4">
              <div className="flex justify-between">
                <span className="text-gray-500">Role</span>
                <span className="font-semibold text-gray-900">{officer.role}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Assigned Centre</span>
                <span className="font-semibold text-gray-900 text-right max-w-[140px]">{officer.assignedCentre}</span>
              </div>
            </div>

            <button
              onClick={handleSave}
              className={`mt-5 w-full rounded-2xl py-2.5 text-sm font-semibold transition-all ${saved ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-[#176B3A] text-white hover:bg-[#145E33]'}`}
            >
              {saved ? '✓ Preferences Saved' : 'Save Preferences'}
            </button>

            <button
              onClick={() => setShowLogout(true)}
              className="mt-3 w-full rounded-2xl border border-gray-200 py-2.5 text-sm font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Logout Modal */}
      {showLogout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-gray-900">Logout from KisanSetu?</h3>
            <p className="mt-2 text-sm text-gray-500">Your active session at {officer.assignedCentre} will end.</p>
            <div className="mt-6 flex gap-3">
              <button onClick={() => setShowLogout(false)} className="flex-1 rounded-2xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-700">Cancel</button>
              <button
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    window.localStorage.removeItem('kisansetu-officer-auth');
                  }
                  setShowLogout(false);
                  window.location.href = '/officer/login';
                }}
                className="flex-1 rounded-2xl bg-[#176B3A] py-2.5 text-sm font-semibold text-white"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
