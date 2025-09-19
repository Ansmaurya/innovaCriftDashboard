

"use client";
import { Menu, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
interface HeaderProps {
  onToggleSidebar: () => void;
}

export default function Header({ onToggleSidebar }: HeaderProps) {
  return (
    <header className="flex h-16 items-center gap-2 border-b bg-gray-900 text-white">
      {/* Sidebar Toggle + Breadcrumb */}
      <div className="flex flex-1 items-center gap-2 px-3">
        <button
          onClick={onToggleSidebar}
          className="size-9 flex items-center justify-center rounded-md hover:bg-gray-700 text-gray-400 hover:text-white"
        >
          <Menu size={22} />
          <span className="sr-only">Toggle Sidebar</span>
        </button>

        {/* Breadcrumb */}
        <nav aria-label="breadcrumb" className="ml-2 hidden md:block">
          <ol className="flex items-center gap-2 text-sm text-gray-400">
            <li>
              <Link href="/" className="hover:text-white">Dashboard</Link>
            </li>
            <li>
              <ChevronRight size={16} />
            </li>
            <li className="text-white">Contacts</li>
          </ol>
        </nav>
      </div>

      {/* Right actions */}
      <div className="flex gap-3 items-center pr-4">
        {/* Hide Feedback button on mobile */}
        <button className="hidden md:block border px-3 h-8 rounded-md text-sm hover:bg-gray-700">
          Feedback
        </button>

        {/* Profile image always visible */}
        <button className="rounded-full overflow-hidden size-8">
         <Image
  src="https://raw.githubusercontent.com/origin-space/origin-images/refs/heads/main/exp1/avatar-40-13_fyeref.jpg"
  alt="Profile"
  width={32}       // w-8 = 32px
  height={32}      // h-8 = 32px
  className="rounded-full object-cover"
/>
        </button>
      </div>
    </header>
  );
}
