import { NavLink } from "react-router-dom";
import {
  Home,
  Ticket,
  Lightbulb,
  Users,
  FileText,
  Settings,
  CreditCard,
} from "lucide-react";

const primaryNavItems = [
  { label: "Overview", icon: Home, to: "/" },
  { label: "Tickets", icon: Ticket, to: "/tickets" },
  { label: "Ideas", icon: Lightbulb, to: "#" },
  { label: "Contacts", icon: Users, to: "#" },
  { label: "Agents", icon: Users, to: "#" },
  { label: "Articles", icon: FileText, to: "#" },
];

const secondaryItems = [
  { label: "Settings", icon: Settings, to: "#" },
  { label: "Subscription", icon: CreditCard, to: "#" },
];

function NavItem({ to, label, icon: Icon}) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
          isActive
            ? "bg-white/15 text-white"
            : "text-slate-300 hover:bg-white/10 hover:text-white"
        }`
      }
    >
      <Icon size={18} aria-hidden="true" />
      <span>{label}</span>
    </NavLink>
  );
}

export function Sidebar() {
  return (
    <aside className="flex h-screen w-64 flex-col bg-[#252936] text-slate-100 shadow-lg">
      <div className="flex items-center gap-3 cursor-pointer px-8 py-6 text-lg font-semibold border-b border-slate-800">
        <span className=" hover:color-black inline-flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500 text-white font-semibold">
          D
        </span>
        <div className="flex items-center  gap-2">
          <span>Dashboard</span>
          <span>Kit</span>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-4 py-4" aria-label="Primary">
        {primaryNavItems.map((item) => (
          <NavItem key={item.label} {...item} />
        ))}
      </nav>

      <nav className="mt-auto space-y-1 px-4 pb-6 border-t border-slate-800" aria-label="Secondary">
        {secondaryItems.map((item) => (
          <NavItem key={item.label} {...item} />
        ))}
      </nav>
    </aside>
  );
}
