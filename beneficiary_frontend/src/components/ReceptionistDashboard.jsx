import React, { useState, useEffect } from "react";
import SidebarLayout from "../layouts/SidebarLayout";
import API from "../api/axios";

export default function ReceptionistDashboard() {
  const [beneficiaries, setBeneficiaries] = useState([]);
  const [form, setForm] = useState({
    cnic: "",
    name: "",
    phone: "",
    address: "",
    purpose: "",
  });
  const [loading, setLoading] = useState(false);

  const fetchBeneficiariesToday = async () => {
    try {
      const res = await API.get("/beneficiary");
      // Filter only today's entries
      const today = new Date().toISOString().split("T")[0];
      const todayBeneficiaries = res.data.filter((b) => {
        const createdDate = new Date(b.createdAt).toISOString().split("T")[0];
        return createdDate === today;
      });
      setBeneficiaries(todayBeneficiaries);
    } catch (err) {
      alert(err.response?.data?.message || "Error fetching beneficiaries");
    }
  };

  useEffect(() => {
    fetchBeneficiariesToday();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await API.post("/beneficiary", form);
      alert(`Beneficiary created! Token: ${res.data.beneficiaryToken}`);
      setForm({
        cnic: "",
        name: "",
        phone: "",
        address: "",
        purpose: "",
      });
      fetchBeneficiariesToday();
    } catch (err) {
      alert(err.response?.data?.message || "Error creating beneficiary");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SidebarLayout>
      <h1 className="text-3xl font-bold mb-6">Receptionist Dashboard</h1>

      {/* Register Beneficiary Form */}
      <div className="bg-white shadow rounded p-6 mb-8 max-w-xl">
        <h2 className="text-xl font-semibold mb-4">Register New Beneficiary</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="cnic"
            placeholder="CNIC"
            value={form.cnic}
            onChange={handleChange}
            required
            className="border p-2 rounded w-full"
          />
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
            className="border p-2 rounded w-full"
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
            className="border p-2 rounded w-full"
          />
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
            required
            className="border p-2 rounded w-full"
          />
          <input
            type="text"
            name="purpose"
            placeholder="Purpose"
            value={form.purpose}
            onChange={handleChange}
            required
            className="border p-2 rounded w-full"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50"
          >
            {loading ? "Registering..." : "Register Beneficiary"}
          </button>
        </form>
      </div>

      {/* Today's Beneficiaries */}
      <div>
        <h2 className="text-xl font-semibold mb-4">
          Today's Registered Beneficiaries ({beneficiaries.length})
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-200 bg-white shadow">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-2">Token</th>
                <th className="border p-2">CNIC</th>
                <th className="border p-2">Name</th>
                <th className="border p-2">Phone</th>
                <th className="border p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {beneficiaries.length > 0 ? (
                beneficiaries.map((b) => (
                  <tr key={b._id} className="text-center">
                    <td className="border p-2">{b._id}</td>
                    <td className="border p-2">{b.cnic}</td>
                    <td className="border p-2">{b.name}</td>
                    <td className="border p-2">{b.phone}</td>
                    <td className="border p-2">{b.status}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="p-4 text-gray-500">
                    No beneficiaries registered today.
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
