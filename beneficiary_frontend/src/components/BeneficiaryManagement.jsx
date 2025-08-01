import React, { useEffect, useState } from "react";
import SidebarLayout from "../layouts/SidebarLayout";
import API from "../api/axios";

export default function BeneficiaryManagement() {
  const [beneficiaries, setBeneficiaries] = useState([]);
  const [filteredBeneficiaries, setFilteredBeneficiaries] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const fetchBeneficiaries = async () => {
    try {
      const res = await API.get("/beneficiary");
      setBeneficiaries(res.data);
      setFilteredBeneficiaries(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Error fetching beneficiaries");
    }
  };

  useEffect(() => {
    fetchBeneficiaries();
  }, []);

  // Search + Filter
  useEffect(() => {
    let filtered = beneficiaries;

    if (search.trim() !== "") {
      filtered = filtered.filter(
        (b) =>
          b.name.toLowerCase().includes(search.toLowerCase()) ||
          b.cnic.includes(search)
      );
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((b) => b.status === statusFilter);
    }

    setFilteredBeneficiaries(filtered);
  }, [search, statusFilter, beneficiaries]);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this beneficiary?")) return;
    try {
      await API.delete(`/beneficiary/${id}`);
      alert("Beneficiary deleted");
      fetchBeneficiaries();
    } catch (err) {
      alert(err.response?.data?.message || "Error deleting beneficiary");
    }
  };

  return (
    <SidebarLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-primary">Beneficiary Management</h1>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <input
            type="text"
            placeholder="Search by Name or CNIC"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-2 rounded w-full sm:w-1/2 focus:ring-2 focus:ring-secondary"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border p-2 rounded w-full sm:w-48 focus:ring-2 focus:ring-secondary"
          >
            <option value="all">All Status</option>
            <option value="New">New</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-200 bg-white shadow">
            <thead className="bg-primary text-white">
              <tr>
                <th className="border p-2">CNIC</th>
                <th className="border p-2">Name</th>
                <th className="border p-2">Phone</th>
                <th className="border p-2">Status</th>
                <th className="border p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBeneficiaries.length > 0 ? (
                filteredBeneficiaries.map((b) => (
                  <tr key={b._id} className="text-center hover:bg-gray-100">
                    <td className="border p-2">{b.cnic}</td>
                    <td className="border p-2">{b.name}</td>
                    <td className="border p-2">{b.phone}</td>
                    <td className="border p-2">{b.status}</td>
                    <td className="border p-2 space-x-2">
                      <button
                        onClick={() => handleDelete(b._id)}
                        className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="p-4 text-gray-500">
                    No beneficiaries found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </SidebarLayout>
  );
}
