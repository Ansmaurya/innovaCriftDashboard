"use client";
import React, { useState } from "react";

interface ContactFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved: () => void;
}

export default function AddContactModal({
  isOpen,
  onClose,
  onSaved,
}: ContactFormModalProps) {
  const [form, setForm] = useState({
    name: "",
    id: "",
    status: "Inactive",
    location: "",
    verified: false,
    referral: "",
    value: 0,
    avatar: "", // ✅ added avatar field
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.currentTarget;

    if (type === "checkbox") {
      const checked = (e.currentTarget as HTMLInputElement).checked;
      setForm((prev) => ({ ...prev, [name]: checked }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to save contact");

      if (onSaved) onSaved();
      onClose();
      setForm({
        name: "",
        id: "",
        status: "Inactive",
        location: "",
        verified: false,
        referral: "",
        value: 0,
        avatar: "", // ✅ reset avatar
      });
    } catch (err) {
      console.error("Error saving contact:", err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-lg">
        <h2 className="text-xl font-semibold mb-4">Add New Contact</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 mt-1 bg-gray-50 text-black"
              placeholder="Enter name"
              required
            />
          </div>

          {/* ID */}
          <div>
            <label className="block text-sm font-medium">ID</label>
            <input
              type="text"
              name="id"
              value={form.id}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 mt-1 bg-gray-50 text-black"
              placeholder="Enter ID"
              required
            />
          </div>

          {/* Avatar */}
          <div>
            <label className="block text-sm font-medium">Avatar URL</label>
            <input
              type="url"
              name="avatar"
              value={form.avatar}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 mt-1 bg-gray-50 text-black"
              placeholder="https://example.com/avatar.jpg"
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium">Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 mt-1 bg-gray-50 text-black"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium">Location</label>
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 mt-1 bg-gray-50 text-black"
              placeholder="Enter location"
            />
          </div>

          {/* Verified */}
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              name="verified"
              checked={form.verified}
              onChange={handleChange}
              className="h-4 w-4 text-green-600 border-gray-300 rounded"
            />
            <label className="text-sm text-black">Verified</label>
          </div>

          {/* Referral */}
          <div>
            <label className="block text-sm font-medium">Referral</label>
            <input
              type="text"
              name="referral"
              value={form.referral}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 mt-1 bg-gray-50 text-black"
              placeholder="Enter referral"
            />
          </div>

          {/* Value */}
          <div>
            <label className="block text-sm font-medium">Value</label>
            <input
              type="number"
              name="value"
              value={form.value}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 mt-1 bg-gray-50 text-black"
              placeholder="Enter value"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Save Contact
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
