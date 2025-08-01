import React, { useEffect, useState } from "react";
import SidebarLayout from "../layouts/SidebarLayout";
import API from "../api/axios.js";

export default function StaffManagement() {
  const [accounts, setAccounts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "staff",
  });
  const [loading, setLoading] = useState(false);

  // Fetch accounts
  const fetchAccounts = async () => {
    try {
      const res = await API.get("/staff");
      setAccounts(res.data.data);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Create account
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post("/staff", form);
      alert("Account created successfully!");
      setForm({ name: "", email: "", password: "", role: "staff" });
      fetchAccounts();
    } catch (err) {
      alert(err.response?.data?.message || "Error occurred");
    } finally {
      setLoading(false);
    }
  };

  // Delete account
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this account?")) return;
    try {
      await API.delete(`/staff/${id}`);
      alert("Deleted successfully");
      fetchAccounts();
    } catch (err) {
      alert(err.response?.data?.message || "Error occurred");
    }
  };

  return (
    <SidebarLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-primary">
          Staff & Receptionist Management
        </h1>

        {/* Create Account Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded shadow space-y-4 max-w-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Name"
              className="border p-2 rounded focus:ring-2 focus:ring-secondary"
              required
            />
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              className="border p-2 rounded focus:ring-2 focus:ring-secondary"
              required
            />
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              className="border p-2 rounded focus:ring-2 focus:ring-secondary"
              required
            />
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="border p-2 rounded focus:ring-2 focus:ring-secondary"
            >
              <option value="staff">Staff</option>
              <option value="receptionist">Receptionist</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-secondary text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
          >
            Create Account
          </button>
        </form>

        {/* Accounts Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-200 bg-white shadow mt-6">
            <thead className="bg-primary text-white">
              <tr>
                <th className="border p-2">Name</th>
                <th className="border p-2">Email</th>
                <th className="border p-2">Role</th>
                <th className="border p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {accounts.length > 0 ? (
                accounts.map((acc) => (
                  <tr key={acc._id} className="text-center hover:bg-gray-100">
                    <td className="border p-2">{acc.name}</td>
                    <td className="border p-2">{acc.email}</td>
                    <td className="border p-2 capitalize">{acc.role}</td>
                    <td className="border p-2 space-x-2">
                      <button
                        onClick={() => handleDelete(acc._id)}
                        className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="p-4 text-gray-500">
                    No accounts found.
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
