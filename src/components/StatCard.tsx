
import React from "react";

export default function StatCard({
  title,
  value,
  change,
  negative = false,
}: {
  title: string;
  value: string;
  change: string;
  negative?: boolean;
}) {
  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <div className="text-sm text-gray-400">{title}</div>
      <div className="text-2xl font-bold mt-1">{value}</div>
      <div className={`mt-2 text-sm ${negative ? "text-red-400" : "text-green-400"}`}>
        {change} vs last week
      </div>
    </div>
  );
}
