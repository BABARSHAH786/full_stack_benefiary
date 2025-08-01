import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaHome,
  FaUsers,
  FaUserFriends,
  FaSignOutAlt,
} from "react-icons/fa";

export default function SidebarLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: "Dashboard", to: "/", icon: FaHome },
    { name: "Beneficiaries", to: "/beneficiaries", icon: FaUserFriends },
    { name: "Staff Management", to: "/staff", icon: FaUsers },
    { name: "Staff Dashboard", to: "/staff/dashboard", icon: FaUsers },
    { name: "Receptionist Dashboard", to: "/receptionist", icon: FaSignOutAlt },
   { name: "Logout", to: "/login", icon: FaSignOutAlt },


  ];

  return (
    <div className="bg-background min-h-screen flex">
      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-primary text-white shadow-lg z-50 transform transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div className="flex justify-between items-center p-4 border-b border-blue-700">
          <h2 className="text-lg font-bold">Beneficiary App</h2>
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden hover:text-accent"
          >
            <FaTimes className="h-6 w-6" />
          </button>
        </div>
        <nav className="mt-4 space-y-1">
          {links.map((link) => {
            const isActive = location.pathname === link.to;
            const Icon = link.icon;
            return (
              <Link
                key={link.name}
                to={link.to}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center px-4 py-2 space-x-3 transition-colors duration-200 ${
                  isActive
                    ? "bg-secondary text-white"
                    : "text-gray-200 hover:bg-blue-700"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col w-full md:ml-64 min-h-screen">
        {/* Topbar */}
        <div className="bg-white shadow p-4 flex items-center justify-between md:justify-end">
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden text-gray-600 hover:text-gray-900"
          >
            <FaBars className="h-6 w-6" />
          </button>
          <h1 className="text-lg font-bold hidden md:block text-gray-700">
            Welcome to Beneficiary Management
          </h1>
        </div>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}