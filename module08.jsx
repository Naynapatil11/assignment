// src/pages/Admin/AnalyticsDashboard.jsx
import React from "react";

export default function AnalyticsDashboard() {
  const analytics = {
    totalPayments: 15000,
    totalCredits: 3200,
    totalEntries: 540,
    activeUsers: 120,
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Analytics Dashboard</h2>

      {/* Summary Table */}
      <table className="w-full border-collapse bg-white shadow-md rounded-xl overflow-hidden mb-6">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 border">Metric</th>
            <th className="p-3 border">Value</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border p-3">Total Payments</td>
            <td className="border p-3">₹{analytics.totalPayments}</td>
          </tr>
          <tr>
            <td className="border p-3">Total Credits Issued</td>
            <td className="border p-3">{analytics.totalCredits}</td>
          </tr>
          <tr>
            <td className="border p-3">Total Contest Entries</td>
            <td className="border p-3">{analytics.totalEntries}</td>
          </tr>
          <tr>
            <td className="border p-3">Active Users</td>
            <td className="border p-3">{analytics.activeUsers}</td>
          </tr>
        </tbody>
      </table>

      {/* Simple Chart (Bar Graph Style) */}
      <div className="grid grid-cols-4 gap-4">
        {Object.entries(analytics).map(([key, value]) => (
          <div
            key={key}
            className="bg-blue-600 text-white p-4 rounded-xl shadow-md flex flex-col items-center"
          >
            <h3 className="font-semibold">{key.replace(/([A-Z])/g, " $1")}</h3>
            <p className="text-xl font-bold mt-2">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
