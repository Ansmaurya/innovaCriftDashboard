

"use client";
import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import clsx from "clsx";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} />

      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div
        className={clsx(
          "flex flex-1 flex-col transition-all duration-300",
          
          isSidebarOpen ? "md:ml-64" : "mr-0"
          
        )}
      >
        <Header onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        <main className="flex-1 overflow-y-auto bg-gray-950 p-6 text-white">
          {children}
        </main>
      </div>
    </div>
  );
}
