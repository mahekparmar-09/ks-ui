'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { mockQueueData } from '../../data/mockOfficerQueue';
import { mockDashboardKPIs } from '../../data/mockOfficer';

const kpis = [
  { label: 'Total Booked', value: 48, icon: '📋', sub: 'today' },
  { label: 'Checked In',   value: 31, icon: '✅', sub: 'arrived' },
  { label: 'Waiting',      value: 12, icon: '⏳', sub: 'in queue', highlight: true },
  { label: 'Completed',    value: 19, icon: '🏁', sub: 'processed' },
];

const quickActions = [
  { icon: '🎫', label: 'Call Next Token', sub: 'Move the queue forward', href: '/officer/queue', bg: 'bg-[#176B3A]/10' },
  { icon: '✅', label: 'Check In Farmer', sub: 'Verify and check in', href: '/officer/queue', bg: 'bg-[#F2B84B]/15' },
  { icon: '⚖️', label: 'Start Weighment', sub: 'Record produce weight', href: '/officer/weighment', bg: 'bg-[#176B3A]/10' },
  { icon: '📦', label: 'Process Procurement', sub: 'Accept or reject produce', href: '/officer/procurement', bg: 'bg-slate-100' },
];

const alerts = [
  { type: 'warn', icon: '⚠️', title: 'Centre backlog is above normal', desc: '12 farmers currently waiting.' },
  { type: 'warn', icon: '⚠️', title: 'Weighing machine #2 requires attention', desc: 'Last reported issue 15 minutes ago.' },
  { type: 'ok',   icon: '✓',  title: 'Counter 1 is operating normally', desc: '' },
];

export default function OfficerDashboardPage() {
  const serving = mockQueueData.find(q => q.status === 'SERVING');
  const nextInQueue = mockQueueData.filter(q => q.status === 'CHECKED_IN' || q.status === 'BOOKED').slice(0, 4);
  const [calledNext, setCalledNext] = useState(false);

  return (
    <div className="space-y-8">
      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-[#176B3A]">Procurement Centre Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">Today&apos;s procurement-centre overview</p>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-500">
          <span>📍</span>
          <span>Nashik Procurement Centre, Nashik, Maharashtra</span>
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {kpis.map((k) => (
          <div
            key={k.label}
            className={`rounded-[20px] border bg-white p-5 shadow-xs ${k.highlight ? 'border-[#F2B84B]/50 bg-[#FFF9EC]' : 'border-gray-100'}`}
          >
            <div className="text-2xl mb-2">{k.icon}</div>
            <p className="text-3xl font-bold text-[#176B3A]">{k.value}</p>
            <p className="mt-1 text-sm font-medium text-gray-700">{k.label}</p>
            <p className="text-xs text-gray-400">{k.sub}</p>
          </div>
        ))}
      </div>

      {/* Two-column: Centre Status + Currently Serving */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Centre Status */}
        <div className="rounded-[20px] border border-gray-100 bg-white p-6 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Procurement Centre</p>
          <h2 className="text-lg font-bold text-gray-900">{mockDashboardKPIs.centreName}</h2>
          <p className="text-sm text-gray-500 mb-4">{mockDashboardKPIs.centreLocation}</p>

          <div className="flex items-center gap-2 mb-5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60"></span>
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
            </span>
            <span className="text-sm font-semibold text-emerald-700">Centre Open</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-gray-50 p-4">
              <p className="text-xs text-gray-500 mb-1">Counters Active</p>
              <p className="text-xl font-bold text-[#176B3A]">3 / 4</p>
            </div>
            <div className="rounded-2xl bg-gray-50 p-4">
              <p className="text-xs text-gray-500 mb-1">Operating Status</p>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                <p className="text-sm font-semibold text-emerald-700">Moving Normally</p>
              </div>
            </div>
            <div className="rounded-2xl bg-gray-50 p-4">
              <p className="text-xs text-gray-500 mb-1">Pending Procurement</p>
              <p className="text-xl font-bold text-[#17231D]">12</p>
            </div>
            <div className="rounded-2xl bg-[#FFF9EC] border border-[#F2B84B]/30 p-4">
              <p className="text-xs text-gray-500 mb-1">Est. Backlog</p>
              <p className="text-xl font-bold text-amber-700">~42 min</p>
            </div>
          </div>
        </div>

        {/* Currently Serving Card */}
        <div className="rounded-[20px] border border-gray-100 bg-white p-6 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Currently Serving</p>

          {serving ? (
            <>
              <div className="rounded-2xl border-2 border-dashed border-[#F2B84B] bg-[#FFF9EC] p-5 mb-4 text-center">
                <p className="text-4xl font-black text-[#176B3A] tracking-tight">{serving.tokenNumber}</p>
                <p className="mt-1 text-base font-semibold text-gray-800">{serving.farmer.name}</p>
                <p className="text-sm text-gray-500">{serving.produceName} • Approx. {serving.estimatedQuantityKg} kg</p>
                <p className="mt-2 text-xs text-gray-400">{serving.assignedCounter}</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => {}}
                  className="flex-1 rounded-2xl bg-[#176B3A] py-2.5 text-sm font-semibold text-white hover:bg-[#145E33] transition-colors"
                >
                  Complete Current
                </button>
                <Link
                  href="/officer/queue"
                  className="flex-1 rounded-2xl border border-[#176B3A] py-2.5 text-center text-sm font-semibold text-[#176B3A] hover:bg-emerald-50 transition-colors"
                >
                  View Details
                </Link>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-10 text-gray-400">
              <span className="text-4xl mb-2">🎫</span>
              <p className="text-sm font-medium">No one being served currently</p>
              <Link href="/officer/queue" className="mt-3 text-sm font-semibold text-[#176B3A] hover:underline">
                Go to Queue →
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions — same card style as Farmer UI */}
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {quickActions.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="group rounded-[20px] border border-gray-100 bg-white p-5 shadow-xs hover:shadow-sm hover:border-[#176B3A]/30 transition-all duration-200"
            >
              <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl text-2xl ${action.bg}`}>
                {action.icon}
              </div>
              <p className="font-semibold text-gray-900 group-hover:text-[#176B3A] transition-colors">{action.label}</p>
              <p className="mt-1 text-xs text-gray-500">{action.sub}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Queue Preview + Alerts side by side */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Queue Preview Table */}
        <div className="lg:col-span-2 rounded-[20px] border border-gray-100 bg-white shadow-xs overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-50">
            <h2 className="font-bold text-gray-900">Current Queue</h2>
            <Link href="/officer/queue" className="text-sm font-semibold text-[#176B3A] hover:underline">
              View All →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50/70">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Token</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Farmer</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Produce</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Est. Qty</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {nextInQueue.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/40 transition-colors">
                    <td className="px-4 py-3 font-bold text-[#176B3A]">{item.tokenNumber}</td>
                    <td className="px-4 py-3 text-gray-900 font-medium">{item.farmer.name}</td>
                    <td className="px-4 py-3 text-gray-600">{item.produceName}</td>
                    <td className="px-4 py-3 text-gray-600">{item.estimatedQuantityKg} kg</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold
                        ${item.status === 'CHECKED_IN' ? 'bg-blue-50 text-blue-700'
                        : item.status === 'SERVING' ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-700'}`}
                      >
                        {item.statusLabel}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href="/officer/queue"
                        className="rounded-xl border border-[#176B3A] px-3 py-1.5 text-xs font-semibold text-[#176B3A] hover:bg-emerald-50 transition-colors"
                      >
                        {item.status === 'BOOKED' ? 'Check In' : 'Call'}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Alerts Panel */}
        <div className="rounded-[20px] border border-gray-100 bg-white p-6 shadow-xs">
          <h2 className="font-bold text-gray-900 mb-4">Important Alerts</h2>
          <div className="space-y-3">
            {alerts.map((a, i) => (
              <div
                key={i}
                className={`rounded-2xl p-4 ${a.type === 'warn' ? 'bg-amber-50 border border-amber-100' : 'bg-emerald-50 border border-emerald-100'}`}
              >
                <div className="flex items-start gap-2.5">
                  <span className={`text-lg ${a.type === 'warn' ? 'text-amber-600' : 'text-emerald-600'}`}>{a.icon}</span>
                  <div>
                    <p className={`text-sm font-semibold ${a.type === 'warn' ? 'text-amber-900' : 'text-emerald-900'}`}>
                      {a.title}
                    </p>
                    {a.desc && <p className="mt-0.5 text-xs text-gray-600">{a.desc}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-gray-100 pt-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Call Next Token</p>
            <button
              onClick={() => setCalledNext(true)}
              className={`w-full rounded-2xl py-2.5 text-sm font-semibold transition-all ${calledNext ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-[#176B3A] text-white hover:bg-[#145E33]'}`}
            >
              {calledNext ? '✓ Called K-024' : '📢 Call Next Token'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
