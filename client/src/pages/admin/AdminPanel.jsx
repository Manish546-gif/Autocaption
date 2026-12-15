import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { useAuth } from "../../lib/auth.jsx";
import { Button } from "../../components/ui/Button.jsx";
import OverviewTab from "./tabs/OverviewTab.jsx";
import UsersTab from "./tabs/UsersTab.jsx";
import JobsTab from "./tabs/JobsTab.jsx";
import OrdersTab from "./tabs/OrdersTab.jsx";
import PacksTab from "./tabs/PacksTab.jsx";
import CouponsTab from "./tabs/CouponsTab.jsx";
import GiftsTab from "./tabs/GiftsTab.jsx";
import ReferralsTab from "./tabs/ReferralsTab.jsx";
import TemplatesTab from "./tabs/TemplatesTab.jsx";
import TicketsTab from "./tabs/TicketsTab.jsx";
import AnnouncementsTab from "./tabs/AnnouncementsTab.jsx";
import FlagsTab from "./tabs/FlagsTab.jsx";
import AuditTab from "./tabs/AuditTab.jsx";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "users", label: "Users" },
  { id: "jobs", label: "Jobs" },
  { id: "orders", label: "Orders" },
  { id: "packs", label: "Catalogue" },
  { id: "coupons", label: "Coupons" },
  { id: "gifts", label: "Gifts" },
  { id: "referrals", label: "Referrals" },
  { id: "templates", label: "Templates" },
  { id: "tickets", label: "Tickets" },
  { id: "announcements", label: "Announcements" },
  { id: "flags", label: "Feature flags" },
  { id: "audit", label: "Audit logs" },
];

const TAB_COMPONENTS = {
  overview: OverviewTab,
  users: UsersTab,
  jobs: JobsTab,
  orders: OrdersTab,
  packs: PacksTab,
  coupons: CouponsTab,
  gifts: GiftsTab,
  referrals: ReferralsTab,
  templates: TemplatesTab,
  tickets: TicketsTab,
  announcements: AnnouncementsTab,
  flags: FlagsTab,
  audit: AuditTab,
};

export default function AdminPanel() {
  const { user } = useAuth();
  const [tab, setTab] = useState("overview");
  const [reloadKey, setReloadKey] = useState(0);
  const ActiveTab = TAB_COMPONENTS[tab] || OverviewTab;

  return (
    <div className="app-page admin-page">
      <header className="page-header">
        <div>
          <span className="label">
            ADMINISTRATION · {(user?.role || "admin").replace("_", " ").toUpperCase()}
          </span>
          <h1>Admin console</h1>
        </div>
        <Button variant="outline" onClick={() => setReloadKey((key) => key + 1)}>
          <RefreshCw size={15} /> Refresh
        </Button>
      </header>

      <div className="toolbar">
        <div className="tabs">
          {TABS.map((item) => (
            <button
              type="button"
              key={item.id}
              className={tab === item.id ? "active" : ""}
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <ActiveTab key={`${tab}-${reloadKey}`} />
    </div>
  );
}
