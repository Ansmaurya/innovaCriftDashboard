

// "use client";
// import React, { useEffect, useState } from "react";
// import ContactRow from "../../components/ContactRow";

// type Contact = {
//   _id: string;
//   name: string;
//   id: string;
//   status?: "Active" | "Inactive";
//   location?: string;
//   verified?: boolean;
//   referral?: string;
//   value?: number;
// };

// export default function ContactsTable() {
//   const [contacts, setContacts] = useState<Contact[]>([]);
//   const [loading, setLoading] = useState(true);

//   // Search + filter states
//   const [search, setSearch] = useState("");
//   const [statusFilter, setStatusFilter] = useState<"All" | "Active" | "Inactive">("All");
//   const [verifiedFilter, setVerifiedFilter] = useState<"All" | "Verified" | "Unverified">("All");

//   async function load() {
//     try {
//       setLoading(true);
//       const res = await fetch("/api/contacts");
//       const data = await res.json();
//       setContacts(data);
//     } catch (err) {
//       console.error("Failed to fetch contacts", err);
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     load();
//   }, []);

//   if (loading) {
//     return <div className="p-4">Loading contacts...</div>;
//   }

//   // Filter contacts
//   const filteredContacts = contacts.filter((c) => {
//     const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());

//     const matchesStatus =
//       statusFilter === "All" ? true : c.status === statusFilter;

//     const matchesVerified =
//       verifiedFilter === "All"
//         ? true
//         : verifiedFilter === "Verified"
//         ? c.verified === true
//         : c.verified === false;

//     return matchesSearch && matchesStatus && matchesVerified;
//   });

//   return (
//     <>
//       <div className="flex items-center justify-between py-8">
//         <h2 className="text-2xl font-semibold">Contacts</h2>
//         <div className="flex items-center gap-3">
//           {/* Search */}
//           <input
//             placeholder="Search by name"
//             className="bg-gray-800 text-white px-3 py-2 rounded w-60 outline-none"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />

//           {/* Status Filter */}
//          {/* Status Filter */}
// <select
//   className="bg-gray-700 text-white px-3 py-2 rounded"
//   value={statusFilter}
//   onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
//     setStatusFilter(e.target.value as "All" | "Active" | "Inactive")
//   }
// >
//   <option value="All">All Status</option>
//   <option value="Active">Active</option>
//   <option value="Inactive">Inactive</option>
// </select>

// {/* Verified Filter */}
// <select
//   className="bg-gray-700 text-white px-3 py-2 rounded"
//   value={verifiedFilter}
//   onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
//     setVerifiedFilter(e.target.value as "All" | "Verified" | "Unverified")
//   }
// >
//   <option value="All">All Verification</option>
//   <option value="Verified">Verified</option>
//   <option value="Unverified">Unverified</option>
// </select>

//         </div>
//       </div>

//       {/* Table */}
//       <div className="mt-2 bg-gray-800 rounded-lg p-4 m-5 overflow-x-auto">
//         <table className="w-full text-left">
//           <thead>
//             <tr className="text-gray-400 text-sm">
//               <th className="py-2">Name</th>
//               <th>ID</th>
//               <th>Status</th>
//               <th>Location</th>
//               <th>Verified</th>
//               <th>Referral</th>
//               <th>Value</th>
//               <th>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredContacts.length === 0 ? (
//               <tr>
//                 <td colSpan={8} className="py-6 text-center text-gray-400">
//                   No contacts found.
//                 </td>
//               </tr>
//             ) : (
//               filteredContacts.map((c) => (
//                 <ContactRow key={c._id} {...c} onUpdated={load} />
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </>
//   );
// }


"use client";
import React, { useEffect, useState } from "react";
import ContactRow from "../../components/ContactRow";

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
  const [loading, setLoading] = useState(true);

  // Search + filter states
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "All" | "Active" | "Inactive"
  >("All");
  const [verifiedFilter, setVerifiedFilter] = useState<
    "All" | "Verified" | "Unverified"
  >("All");

  async function load() {
    try {
      setLoading(true);
      const res = await fetch("/api/contacts");
      const data = await res.json();
      setContacts(data);
    } catch (err) {
      console.error("Failed to fetch contacts", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  if (loading) {
    return <div className="p-4">Loading contacts...</div>;
  }

  // Filter contacts
  const filteredContacts = contacts.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ? true : c.status === statusFilter;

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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-8">
        <h2 className="text-2xl font-semibold">Contacts</h2>
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          {/* Search */}
          <input
            placeholder="Search by name"
            className="bg-gray-800 text-white px-3 py-2 rounded w-full sm:w-60 outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* Status Filter */}
          <select
            className="bg-gray-700 text-white px-3 py-2 rounded w-full sm:w-auto"
            value={statusFilter}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              setStatusFilter(
                e.target.value as "All" | "Active" | "Inactive"
              )
            }
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          {/* Verified Filter */}
          <select
            className="bg-gray-700 text-white px-3 py-2 rounded w-full sm:w-auto"
            value={verifiedFilter}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              setVerifiedFilter(
                e.target.value as "All" | "Verified" | "Unverified"
              )
            }
          >
            <option value="All">All Verification</option>
            <option value="Verified">Verified</option>
            <option value="Unverified">Unverified</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="mt-2 bg-gray-800 rounded-lg p-4 m-5 overflow-x-auto">
        <table className="w-full text-left text-sm sm:text-base">
          <thead>
            <tr className="text-gray-400 text-xs sm:text-sm">
              <th className="py-2">Name</th>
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
                <td colSpan={8} className="py-6 text-center text-gray-400">
                  No contacts found.
                </td>
              </tr>
            ) : (
              filteredContacts.map((c) => (
                <ContactRow
                  key={c._id}
                  {...c}
                  onUpdated={load}
                  selected={false} // added
                  onSelect={() => {}} // added
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
