"use client";
import Link from "next/link";
import clsx from "clsx";
import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Wrench,
  Plug,
  FileText,
  Settings,
  HelpCircle,
  BarChart3,
  LogOut,
  Search,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
}

export default function Sidebar({ isOpen }: SidebarProps) {
  const [activeTeam, setActiveTeam] = useState("InnovaCraft");
  const [isTeamOpen, setIsTeamOpen] = useState(false);

  return (
    <aside
      className={clsx(
        "fixed inset-y-0 left-0 z-50 w-64 bg-[#1E2939] p-4 flex flex-col transform transition-transform duration-300",

        {
          "-translate-x-full": !isOpen,
          "translate-x-0": isOpen,
        }
      )}
    >
      {/* Team Selector */}
      <div className="mb-4">
        <button
          className="flex items-center justify-between w-full px-2 py-2 rounded-md hover:bg-gray-800 text-white font-medium"
          onClick={() => setIsTeamOpen(!isTeamOpen)}
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-500 rounded-md"></div>
            {activeTeam}
          </div>
          {isTeamOpen ? (
            <ChevronUp size={18} className="text-gray-400" />
          ) : (
            <ChevronDown size={18} className="text-gray-400" />
          )}
        </button>

        {isTeamOpen && (
          <div className="mt-2 bg-gray-800 rounded-md text-sm p-2 text-gray-300 space-y-1">
            <button
              onClick={() => setActiveTeam("InnovaCraft")}
              className="flex items-center gap-2 w-full hover:text-green-400"
            >
              <div className="w-5 h-5 bg-green-500 rounded-sm"></div> InnovaCraft
            </button>
            <button
              onClick={() => setActiveTeam("Acme Corp.")}
              className="flex items-center gap-2 w-full hover:text-green-400"
            >
              <div className="w-5 h-5 bg-green-500 rounded-sm"></div> Acme Corp.
            </button>
            <button
              onClick={() => setActiveTeam("Evil Corp.")}
              className="flex items-center gap-2 w-full hover:text-green-400"
            >
              <div className="w-5 h-5 bg-green-500 rounded-sm"></div> Evil Corp.
            </button>
            <button className="flex items-center gap-2 w-full hover:text-green-400">
              ➕ Add team
            </button>
          </div>
        )}
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search..."
          className="w-full bg-[#101828] rounded-md pl-8 pr-2 py-1 text-sm text-gray-300 placeholder-gray-500 focus:outline-none"
        />
      </div>

      {/* Scrollable Menu Section */}
      <div className="flex-1 overflow-y-auto pr-2">
        {/* Sections */}
        <div className="text-gray-400 text-xs font-semibold mb-2">SECTIONS</div>
        <nav className="space-y-2 text-gray-300">
          <Link href="/" className="flex items-center gap-2 hover:text-green-400">
            <LayoutDashboard size={18} /> Dashboard
          </Link>
          <Link
            href="/insights"
            className="flex items-center gap-2 hover:text-green-400"
          >
            <BarChart3 size={18} /> Insights
          </Link>
          <Link
            href="/contacts"
            className="flex items-center gap-2 hover:text-green-400"
          >
            <Users size={18} /> Contacts
          </Link>
          <Link
            href="/tools"
            className="flex items-center gap-2 hover:text-green-400"
          >
            <Wrench size={18} /> Tools
          </Link>
          <Link
            href="/integration"
            className="flex items-center gap-2 hover:text-green-400"
          >
            <Plug size={18} /> Integration
          </Link>
          <Link
            href="/layouts"
            className="flex items-center gap-2 hover:text-green-400"
          >
            <FileText size={18} /> Layouts
          </Link>
          <Link
            href="/reports"
            className="flex items-center gap-2 hover:text-green-400"
          >
            <FileText size={18} /> Reports
          </Link>
        </nav>

        {/* Other */}
        <div className="mt-6 text-gray-400 text-xs font-semibold mb-2">OTHER</div>
        <nav className="space-y-2 text-gray-300">
          <Link
            href="/settings"
            className="flex items-center gap-2 hover:text-green-400"
          >
            <Settings size={18} /> Settings
          </Link>
          <Link
            href="/help"
            className="flex items-center gap-2 hover:text-green-400"
          >
            <HelpCircle size={18} /> Help Center
          </Link>
        </nav>
      </div>

      {/* Sign Out */}
      <div className="pt-4 mt-2 border-t border-gray-800">
        <button className="flex items-center gap-2 text-gray-300 hover:text-red-400">
          <LogOut size={18} /> Sign Out
        </button>
      </div>
    </aside>
  );
}


