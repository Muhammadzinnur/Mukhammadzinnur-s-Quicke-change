import { useLocation } from "react-router-dom";
import { Search, Bell } from "lucide-react";
import Avatar from "../assets/Image/Avatar.png";



export function Header() {
  const location = useLocation();

  const pageInfo = {
    "/": {
      title: "Overview",
      subtitle: "Dashboard summary and ticket status",
    },
    "/tickets": {
      title: "Tickets",
      subtitle: "Manage all your customer support tickets",
    },
  };

  const { title, subtitle } = pageInfo[location.pathname] || {
    title: "Dashboard",
    subtitle: "General overview of your workspace",
  };

  return (
    <header className="flex flex-col gap-4 border-b border-slate-200 bg-white px-8 py-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">{title}</h1>
        <p className="text-sm text-slate-600">{subtitle}</p>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative hidden sm:block">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Search"
            className="h-10 w-56 rounded-full border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200"
            aria-label="Search dashboard"
          />
        </div>

        <button
          type="button"
          className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:text-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          aria-label="Notifications"
        >
          <Bell size={18} />
          <span
            className="absolute right-2 top-2 inline-flex h-2 w-2 rounded-full bg-indigo-500"
            aria-hidden="true"
          />
        </button>

        <div className="flex items-center gap-3">
          <div className="text-right text-sm">
            <div className="font-medium text-slate-900">Jones Ferdinand</div>
            <div className="text-slate-500">Support Specialist</div>
          </div>
          <div className="" >
            <img
              src={Avatar}
              alt="Jones Ferdinand avatar"
              className="h-12 w-12 rounded-full border border-slate-270 object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
}