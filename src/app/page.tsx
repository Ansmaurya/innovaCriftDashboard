"use client";
import React, { useState,  } from "react";
import StatCard from "@/components/StatCard";
import ContactsTable from "@/components/ContactsTable";
import AddContactModal from "@/components/AddContactModal";

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  // const tableRef = useRef<{ fetchContacts: () => void }>(null);

  return (
    <div className="p-2 ">
      {/* Header + Button */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Oilà, Larry!</h1>
          <p className="text-gray-400 mt-1">
            Here’s an overview of your contacts. Manage or create new ones with ease!
          </p>
        </div>

        <div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded text-white"
          >
            Add Contact
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <StatCard title="Connections" value="427,296" change="+12%" />
        <StatCard title="Contacts" value="37,429" change="+42%" />
        <StatCard title="Value" value="$82,439" change="+37%" />
        <StatCard title="Referrals" value="3,497" change="-17%" negative />
      </div>

      {/* Table */}
      <ContactsTable />

      {/* Modal */}
      <AddContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSaved={() => {
          console.log("✅ Contact saved, refresh table");
          // Here you can either re-render <ContactsTable /> or lift state up
          window.location.reload(); // simplest fix (refresh)
        }}
      />
    </div>
  );
}

