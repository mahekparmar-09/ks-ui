import { ReactNode } from "react";
import Sidebar from "./Sidebar";
import FarmerBottomNav from "./FarmerBottomNav";
import FarmerHeader from "./FarmerHeader";

interface AppShellProps {
  children: ReactNode;
  unreadCount?: number;
}

export default function AppShell({ children, unreadCount }: AppShellProps) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex min-h-screen flex-1 flex-col">
        <FarmerHeader unreadCount={unreadCount} />
        <main className="flex-1 px-4 pb-24 pt-4 sm:px-6 lg:px-6 lg:pb-10">
          <div className="mx-auto max-w-[1200px]">{children}</div>
        </main>
      </div>
      <FarmerBottomNav />
    </div>
  );
}
