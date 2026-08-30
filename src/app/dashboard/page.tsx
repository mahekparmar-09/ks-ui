"use client";

import AppShell from "@/components/layout/AppShell";
import WelcomeSection from "@/components/farmer/WelcomeSection";
import ActiveBookingCard from "@/components/farmer/ActiveBookingCard";
import QueueSummary from "@/components/farmer/QueueSummary";
import QuickActions from "@/components/farmer/QuickActions";
import UpcomingBooking from "@/components/farmer/UpcomingBooking";
import ProcurementProgress from "@/components/farmer/ProcurementProgress";
import PaymentSummary from "@/components/farmer/PaymentSummary";
import NotificationList from "@/components/farmer/NotificationList";
import HelpSection from "@/components/farmer/HelpSection";
import { useLanguage } from "@/i18n/LanguageContext";
import { useFarmerProfile } from "@/hooks/useFarmerProfile";
import {
  MOCK_ACTIVE_BOOKING,
  MOCK_UPCOMING_BOOKING,
  MOCK_PROCUREMENT_STEPS,
  MOCK_PAYMENT,
  MOCK_NOTIFICATIONS,
} from "@/data/mockDashboardData";
import { INITIAL_QUEUE_DATA } from "@/data/mockQueueData";

export default function DashboardPage() {
  const { t, language } = useLanguage();
  const farmer = useFarmerProfile();
  const unreadCount = MOCK_NOTIFICATIONS.filter((n) => !n.read).length;

  // Derive display values from the real registered profile
  const farmerName = farmer?.name ?? "";
  const farmerLocation = farmer ? `${farmer.district}, ${farmer.state}` : "";

  return (
    <AppShell unreadCount={unreadCount}>
      <div className="space-y-5">
        <WelcomeSection t={t} name={farmerName} location={farmerLocation} />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ActiveBookingCard
              t={t}
              language={language}
              booking={MOCK_ACTIVE_BOOKING}
              currentToken={INITIAL_QUEUE_DATA.currentToken}
              farmersAhead={INITIAL_QUEUE_DATA.farmersAhead}
              etaMin={INITIAL_QUEUE_DATA.estimatedWaitMin}
              etaMax={INITIAL_QUEUE_DATA.estimatedWaitMax}
            />
          </div>
          <QueueSummary
            t={t}
            currentToken={INITIAL_QUEUE_DATA.currentToken}
            farmerToken={INITIAL_QUEUE_DATA.farmerToken}
            farmersAhead={INITIAL_QUEUE_DATA.farmersAhead}
            etaMin={INITIAL_QUEUE_DATA.estimatedWaitMin}
            etaMax={INITIAL_QUEUE_DATA.estimatedWaitMax}
            status={INITIAL_QUEUE_DATA.queueStatus}
          />
        </div>

        <QuickActions t={t} />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <UpcomingBooking t={t} language={language} booking={MOCK_UPCOMING_BOOKING} />
          <ProcurementProgress t={t} steps={MOCK_PROCUREMENT_STEPS} />
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <PaymentSummary t={t} payment={MOCK_PAYMENT} />
          <NotificationList t={t} language={language} notifications={MOCK_NOTIFICATIONS} />
        </div>

        <HelpSection t={t} />
      </div>
    </AppShell>
  );
}
