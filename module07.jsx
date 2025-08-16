// src/pages/Admin/ContestScheduler.jsx
import React, { useState } from "react";

export default function ContestScheduler() {
  const [contests, setContests] = useState([
    { id: 1, name: "Weekly Contest 1", start: "2025-08-20T10:00", end: "2025-08-20T12:00", status: "Upcoming" },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    start: "",
    end: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    const newContest = {
      id: contests.length + 1,
      name: formData.name,
      start: formData.start,
      end: formData.end,
      status: "Upcoming",
    };
    setContests([...contests, newContest]);
    setFormData({ name: "", start: "", end: "" });
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Contest Scheduler</h2>

      {/* Add Contest Form */}
      <div className="bg-white shadow-md p-4 rounded-xl mb-6">
        <h3 className="font-semibold mb-2">Add New Contest</h3>
        <input
          type="text"
          name="name"
          placeholder="Contest Name"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 rounded w-full mb-2"
        />
        <input
          type="datetime-local"
          name="start"
          value={formData.start}
          onChange={handleChange}
          className="border p-2 rounded w-full mb-2"
        />
        <input
          type="datetime-local"
          name="end"
          value={formData.end}
          onChange={handleChange}
          className="border p-2 rounded w-full mb-2"
        />
        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Add Contest
        </button>
      </div>

      {/* Contest List */}
      <table className="w-full border-collapse bg-white shadow-md rounded-xl overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 border">Contest Name</th>
            <th className="p-3 border">Start Date</th>
            <th className="p-3 border">End Date</th>
            <th className="p-3 border">Status</th>
          </tr>
        </thead>
        <tbody>
          {contests.map((contest) => (
            <tr key={contest.id} className="text-center">
              <td className="border p-2">{contest.name}</td>
              <td className="border p-2">{contest.start}</td>
              <td className="border p-2">{contest.end}</td>
              <td className="border p-2">
                <span
                  className={`px-3 py-1 rounded text-white ${
                    contest.status === "Upcoming"
                      ? "bg-yellow-500"
                      : contest.status === "Ongoing"
                      ? "bg-green-500"
                      : "bg-red-500"
                  }`}
                >
                  {contest.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
