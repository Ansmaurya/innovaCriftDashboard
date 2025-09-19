


"use client";
import React, { useState } from "react";
import Image from "next/image";
type Props = {
  _id: string;
  name: string;
  id: string;
  status?: string;
  location?: string;
  verified?: boolean;
  referral?: string;
  value?: number;
  onUpdated?: () => void;
  avatar?: string;

  // NEW props
  selected: boolean;
  onSelect: (id: string, checked: boolean) => void;
};
type ContactUpdate = {
  status?: "Active" | "Inactive";
  verified?: boolean;
};

export default function ContactRow({
  _id,
  name,
  id,
  status,
  location,
  verified,
  referral,
  value,
  avatar,
  onUpdated,
  selected,
  onSelect,
}: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const updateContact = async (updates: ContactUpdate) => {
    try {
      setLoading(true);
      await fetch(`/api/contacts/${_id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      onUpdated?.();
    } catch (err) {
      console.error("Failed to update contact", err);
    } finally {
      setLoading(false);
      setMenuOpen(false);
    }
  };

  const deleteContact = async () => {
    try {
      setLoading(true);
      await fetch(`/api/contacts/${_id}`, { method: "DELETE" });
      onUpdated?.();
    } catch (err) {
      console.error("Failed to delete contact", err);
    } finally {
      setLoading(false);
      setMenuOpen(false);
    }
  };

  return (
    <tr className="border-b border-gray-700 text-gray-200 text-sm">
      {/* ✅ Checkbox column */}
      <td className="px-2">
        <input
          type="checkbox"
          checked={selected}
          onChange={(e) => onSelect(_id, e.target.checked)}
        />
      </td>

      <td className="py-3 flex items-center gap-3">
      <Image
  src={
    avatar ||
    "https://raw.githubusercontent.com/origin-space/origin-images/refs/heads/main/exp1/avatar-40-06_rhmjht.jpg"
  }
  alt={name}
  width={32}        // 8 * 4px = 32px
  height={32}       // 8 * 4px = 32px
  className="rounded-full object-cover"
/>
        <span className="font-medium">{name}</span>
      </td>
      <td>{id}</td>
      <td>
        {status === "Active" ? (
          <span className="text-green-400">● Active</span>
        ) : (
          <span className="text-gray-400">- Inactive</span>
        )}
      </td>
      <td>{location}</td>
      <td>{verified ? "✔" : "✖"}</td>
       <td className="py-3 flex items-center gap-3">
       <Image
  src={
    avatar ||
    "https://raw.githubusercontent.com/origin-space/origin-images/refs/heads/main/exp1/avatar-40-06_rhmjht.jpg"
  }
  alt={name}
  width={32}        // 8 * 4px = 32px
  height={32}       // 8 * 4px = 32px
  className="rounded-full object-cover"
/>
         <span className="font-medium">{referral || "-"}</span>
      </td>
      <td>
        <div className="h-2 w-24 bg-gray-600 rounded">
          <div
            className="h-2 bg-green-500 rounded"
            style={{ width: `${value || 0}%` }}
          ></div>
        </div>
      </td>

      {/* Action column */}
      <td className="relative">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-1 hover:bg-gray-700 rounded"
          disabled={loading}
        >
          ⋮
        </button>

        {menuOpen && (
          <div className="absolute right-0 mt-2 w-44 bg-gray-900 border border-gray-700 rounded shadow-lg z-10">
            {status === "Active" ? (
              <button
                onClick={() => updateContact({ status: "Inactive" })}
                className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-700"
              >
                Deactivate contact
              </button>
            ) : (
              <button
                onClick={() => updateContact({ status: "Active" })}
                className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-700"
              >
                Activate contact
              </button>
            )}

            {verified ? (
              <button
                onClick={() => updateContact({ verified: false })}
                className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-700"
              >
                Unverify contact
              </button>
            ) : (
              <button
                onClick={() => updateContact({ verified: true })}
                className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-700"
              >
                Verify contact
              </button>
            )}

            <button
              onClick={deleteContact}
              className="block w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-700"
            >
              Delete
            </button>
          </div>
        )}
      </td>
    </tr>
  );
}
