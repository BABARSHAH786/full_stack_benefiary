import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import SidebarLayout from "../layouts/SidebarLayout";
import API from "../api/axios";

export default function BeneficiaryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [beneficiary, setBeneficiary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newStatus, setNewStatus] = useState("");

  const fetchBeneficiary = async () => {
    try {
      const res = await API.get(`/beneficiary/${id}`);
      setBeneficiary(res.data.beneficiary);
      setNewStatus(res.data.beneficiary.status || "New");
    } catch (err) {
      alert(err.response?.data?.message || "Error fetching beneficiary");
      navigate("/beneficiaries");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async () => {
    try {
      await API.patch(`/beneficiary/${id}`, {
        status: newStatus,
        history: [
          ...(beneficiary.history || []),
          `Status updated to ${newStatus} on ${new Date().toLocaleString()}`,
        ],
      });
      alert("Status updated successfully");
      fetchBeneficiary();
    } catch (err) {
      alert(err.response?.data?.message || "Error updating status");
    }
  };

  useEffect(() => {
    fetchBeneficiary();
  }, [id]);

  if (loading) return <div className="p-6">Loading...</div>;

  if (!beneficiary) return null;

  return (
    <SidebarLayout>
      <h1 className="text-3xl font-bold mb-4">
        Beneficiary Detail: {beneficiary.name}
      </h1>

      <div className="bg-white shadow rounded p-6 space-y-4 max-w-2xl">
        <p>
          <strong>CNIC:</strong> {beneficiary.cnic}
        </p>
        <p>
          <strong>Phone:</strong> {beneficiary.phone}
        </p>
        <p>
          <strong>Address:</strong> {beneficiary.address}
        </p>
        <p>
          <strong>Purpose:</strong> {beneficiary.purpose}
        </p>

        {/* Status Update */}
        <div className="mt-4">
          <label className="block mb-2 font-semibold">Status</label>
          <select
            value={newStatus}
            onChange={(e) => setNewStatus(e.target.value)}
            className="border p-2 rounded w-full max-w-xs"
          >
            <option value="New">New</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
          <button
            onClick={updateStatus}
            className="mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Update Status
          </button>
        </div>

        {/* History */}
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-2">History</h2>
          {beneficiary.history && beneficiary.history.length > 0 ? (
            <ul className="list-disc list-inside space-y-1">
              {beneficiary.history.map((h, index) => (
                <li key={index} className="text-gray-700">
                  {h}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No history yet.</p>
          )}
        </div>
      </div>
    </SidebarLayout>
  );
}
