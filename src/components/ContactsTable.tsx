
"use client";
import React, { useEffect, useState } from "react";
import ContactRow from "./ContactRow";

type Contact = {
  _id: string;
  name: string;
  id: string;
  status?: "Active" | "Inactive";
  location?: string;
  verified?: boolean;
  referral?: string;
  value?: number;
};

export default function ContactsTable() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  // const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<string[]>([]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | "Active" | "Inactive">("All");
  const [verifiedFilter, setVerifiedFilter] = useState<"All" | "Verified" | "Unverified">("All");

  async function load() {
    try {
      // setLoading(true);
      const res = await fetch("/api/contacts");
      const data = await res.json();
      setContacts(data);
      setSelected([]); // clear selection
    } catch (err) {
      console.error("Failed to fetch contacts", err);
    } finally {
      // setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function deleteSelected() {
    try {
      await Promise.all(selected.map((id) => fetch(`/api/contacts/${id}`, { method: "DELETE" })));
      load();
    } catch (err) {
      console.error("Failed bulk delete", err);
    }
  }

  const filteredContacts = contacts.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "All" ? true : c.status === statusFilter;
    const matchesVerified =
      verifiedFilter === "All"
        ? true
        : verifiedFilter === "Verified"
        ? c.verified === true
        : c.verified === false;

    return matchesSearch && matchesStatus && matchesVerified;
  });

  return (
    <>
      <div className="flex items-center justify-between py-8">
        <h2 className="text-2xl font-semibold">Contacts</h2>
        <div className="flex items-center gap-3">
          <input
            placeholder="Search by name"
            className="bg-gray-800 text-white px-3 py-2 rounded w-60 outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="bg-gray-700 text-white px-3 py-2 rounded"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as "All" | "Active" | "Inactive")}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          <select
            className="bg-gray-700 text-white px-3 py-2 rounded"
            value={verifiedFilter}
            onChange={(e) => setVerifiedFilter(e.target.value as "All" | "Verified" | "Unverified")}
          >
            <option value="All">All Verification</option>
            <option value="Verified">Verified</option>
            <option value="Unverified">Unverified</option>
          </select>

          {/* ✅ Bulk Delete Button */}
          {selected.length > 0 && (
            <button
              onClick={deleteSelected}
              className="bg-red-600 text-white px-4 py-2 rounded"
            >
              Delete ({selected.length})
            </button>
          )}
        </div>
      </div>
      
     <div className="overflow-x-auto">
      <div className="mt-2 bg-gray-800 rounded-lg p-4 overflow-x-auto">
        <table className="min-w-max w-full text-left">
          <thead>
            <tr className="text-gray-400 text-sm">
              <th className="px-2">
                <input
                  type="checkbox"
                  checked={selected.length === filteredContacts.length && filteredContacts.length > 0}
                  onChange={(e) =>
                    setSelected(
                      e.target.checked ? filteredContacts.map((c) => c._id) : []
                    )
                  }
                />
              </th>
              <th>Name</th>
              <th>ID</th>
              <th>Status</th>
              <th>Location</th>
              <th>Verified</th>
              <th>Referral</th>
              <th>Value</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredContacts.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-6 text-center text-gray-400">
                  Loading...
                </td>
              </tr>
            ) : (
              filteredContacts.map((c) => (
                <ContactRow
                  key={c._id}
                  {...c}
                  onUpdated={load}
                  selected={selected.includes(c._id)}
                  onSelect={(id, checked) =>
                    setSelected((prev) =>
                      checked ? [...prev, id] : prev.filter((x) => x !== id)
                    )
                  }
                />
              ))
            )}
          </tbody>
        </table>
      </div>
      </div>
    </>
  );
}
