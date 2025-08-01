import React, { useState } from "react";
import SidebarLayout from "../layouts/SidebarLayout";
import API from "../api/axios";

export default function StaffDashboard() {
  const [search, setSearch] = useState("");
  const [beneficiary, setBeneficiary] = useState(null);
  const [loading, setLoading] = useState(false);

  // Search by CNIC or ID (token)
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!search.trim()) return alert("Enter CNIC or Token ID");

    setLoading(true);
    setBeneficiary(null);

    try {
      // Try fetching by ID first
      let res = await API.get(`/beneficiary/${search.trim()}`);
      setBeneficiary(res.data.beneficiary);
    } catch (err) {
      try {
        // If not found by ID, try all and search CNIC manually
        const all = await API.get("/beneficiary");
        const found = all.data.find((b) => b.cnic === search.trim());
        if (found) setBeneficiary(found);
        else alert("No beneficiary found.");
      } catch (err2) {
        alert(err2.response?.data?.message || "Error fetching beneficiary");
      }
    } finally {
      setLoading(false);
    }
  };

  // Update status and push to history
  const handleStatusChange = async (status) => {
    if (!beneficiary) return;
    if (!confirm(`Are you sure you want to mark as ${status}?`)) return;

    try {
      const updatedHistory = [
        ...beneficiary.history,
        { action: status, date: new Date().toISOString() },
      ];

      const res = await API.patch(`/beneficiary/${beneficiary._id}`, {
        status,
        history: updatedHistory,
      });

      setBeneficiary(res.data.data);
      alert(`Status updated to ${status}`);
    } catch (err) {
      alert(err.response?.data?.message || "Error updating status");
    }
  };

  return (
    <SidebarLayout>
      <div className="p-4 sm:p-6 space-y-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
          Staff Dashboard
        </h1>

        {/* Search Box */}
        <form
          onSubmit={handleSearch}
          className="flex flex-col sm:flex-row gap-4 sm:items-center"
        >
          <input
            type="text"
            placeholder="Enter CNIC or Token ID"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-2 rounded w-full sm:w-1/2"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        {/* Beneficiary Details */}
        {beneficiary && (
          <div className="bg-white p-4 rounded shadow space-y-4">
            <h2 className="text-xl font-bold text-gray-700">Beneficiary Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <p><strong>CNIC:</strong> {beneficiary.cnic}</p>
              <p><strong>Name:</strong> {beneficiary.name}</p>
              <p><strong>Phone:</strong> {beneficiary.phone}</p>
              <p><strong>Address:</strong> {beneficiary.address}</p>
              <p><strong>Purpose:</strong> {beneficiary.purpose}</p>
              <p><strong>Status:</strong> {beneficiary.status}</p>
            </div>

            {/* Status Buttons */}
            <div className="flex gap-4">
              <button
                onClick={() => handleStatusChange("Approved")}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Approve
              </button>
              <button
                onClick={() => handleStatusChange("Rejected")}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                Reject
              </button>
            </div>

            {/* History */}
            {beneficiary.history.length > 0 && (
              <div className="mt-4">
                <h3 className="font-bold text-gray-700 mb-2">History:</h3>
                <ul className="list-disc ml-6 space-y-1">
                  {beneficiary.history.map((h, i) => (
                    <li key={i}>
                      {h.action} on {new Date(h.date).toLocaleString()}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </SidebarLayout>
  );
}
