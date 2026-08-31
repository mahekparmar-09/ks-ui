'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { OfficerSidebar } from '../../components/officer/OfficerSidebar';
import { OfficerHeader } from '../../components/officer/OfficerHeader';

export default function OfficerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  // If on officer login page, render full standalone layout
  if (pathname === '/officer/login') {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-[#F2F4F0] text-[#17231D] antialiased">
      {/* White Sidebar - matches Farmer UI sidebar exactly */}
      <OfficerSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Right side: header + content */}
      <div className="flex flex-1 flex-col min-w-0">
        <OfficerHeader onToggleSidebar={() => setSidebarOpen(true)} />

        <main className="flex-1 px-6 py-8 lg:px-8 max-w-none overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}

