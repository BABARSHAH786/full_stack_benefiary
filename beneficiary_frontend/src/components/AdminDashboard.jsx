// import React from "react";
// import { useEffect, useState } from "react";
// import API from "../api/axios";
// import { Link } from "react-router-dom";
// import SidebarLayout from "../layouts/SidebarLayout";


// export default function AdminDashboard() {
//   const [beneficiaries, setBeneficiaries] = useState([]);
//   const [staff, setStaff] = useState([]);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const ben = await API.get("/beneficiary");
//         setBeneficiaries(ben.data);

//         const st = await API.get("/staff");
//         setStaff(st.data.data);
//       } catch (err) {
//         console.error(err.response?.data || err.message);
//       }
//     };
//     fetchData();
//   }, []);

//   return (
//     <>
//     <SidebarLayout>
//       <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>
//       <p>Show your stats here...</p>
//     </SidebarLayout>
//     <nav className="bg-gray-800 p-4 text-white">
//       <Link to="/dashboard" className="mr-4">Dashboard</Link>
//       <Link to="/beneficiaries" className="mr-4">Beneficiaries</Link>
//       <Link to="/staff">Staff Management</Link>
//       <Link to="/login" className="ml-4">Logout</Link>
//     </nav>
//     <div className="p-6 space-y-6">
//       <h1 className="text-3xl font-bold">Admin Dashboard</h1>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         <div className="bg-white shadow p-4 rounded">
//           <h3 className="text-gray-500">Total Beneficiaries</h3>
//           <p className="text-2xl font-bold text-blue-600">{beneficiaries.length}</p>
//         </div>
//         <div className="bg-white shadow p-4 rounded">
//           <h3 className="text-gray-500">Staff Accounts</h3>
//           <p className="text-2xl font-bold text-green-600">{staff.length}</p>
//         </div>
//         <div className="bg-white shadow p-4 rounded">
//           <h3 className="text-gray-500">Pending Status</h3>
//           <p className="text-2xl font-bold text-yellow-500">
//             {beneficiaries.filter(b => b.status === "New").length}
//           </p>
//         </div>
//       </div>
//     </div>
//     </>
//   );
// }



// new
import React from "react";
import { useEffect, useState } from "react";
import SidebarLayout from "../layouts/SidebarLayout";
import API from "../api/axios";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalBeneficiaries: 0,
    newToday: 0,
    totalStaff: 0,
    totalReceptionists: 0,
  });

  const fetchStats = async () => {
    try {
      // Get Beneficiaries
      const resBeneficiaries = await API.get("/beneficiary");
      const beneficiaries = resBeneficiaries.data;

      // Calculate new beneficiaries today
      const today = new Date().toISOString().slice(0, 10);
      const newToday = beneficiaries.filter((b) =>
        b.createdAt?.startsWith(today)
      ).length;

      // Get staff/receptionists
      const resStaff = await API.get("/staff");
      const accounts = resStaff.data.data;

      const totalStaff = accounts.filter((a) => a.role === "staff").length;
      const totalReceptionists = accounts.filter(
        (a) => a.role === "receptionist"
      ).length;

      setStats({
        totalBeneficiaries: beneficiaries.length,
        newToday,
        totalStaff,
        totalReceptionists,
      });
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const cardClass =
    "bg-white shadow rounded-lg p-6 text-center hover:shadow-lg transition";

  return (
    <SidebarLayout>
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className={cardClass}>
          <h2 className="text-2xl font-bold text-blue-600">
            {stats.totalBeneficiaries}
          </h2>
          <p className="text-gray-600">Total Beneficiaries</p>
        </div>

        <div className={cardClass}>
          <h2 className="text-2xl font-bold text-green-600">
            {stats.newToday}
          </h2>
          <p className="text-gray-600">New Beneficiaries Today</p>
        </div>

        <div className={cardClass}>
          <h2 className="text-2xl font-bold text-purple-600">
            {stats.totalStaff}
          </h2>
          <p className="text-gray-600">Total Staff</p>
        </div>

        <div className={cardClass}>
          <h2 className="text-2xl font-bold text-yellow-600">
            {stats.totalReceptionists}
          </h2>
          <p className="text-gray-600">Total Receptionists</p>
        </div>
      </div>
    </SidebarLayout>
  );
}
