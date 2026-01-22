import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  const getDashboardContent = () => {
    switch (user?.role) {
      case 'Super Admin':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">Super Admin Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                <h3 className="text-gray-600 text-sm font-semibold">Total Employees</h3>
                <p className="text-3xl font-bold text-gray-800 mt-2">150</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
                <h3 className="text-gray-600 text-sm font-semibold">Active Departments</h3>
                <p className="text-3xl font-bold text-gray-800 mt-2">12</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
                <h3 className="text-gray-600 text-sm font-semibold">Monthly Payroll</h3>
                <p className="text-3xl font-bold text-gray-800 mt-2">₹45L</p>
              </div>
            </div>
          </div>
        );
      case 'Payroll Admin':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">Payroll Admin Dashboard</h2>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Pending Payroll Approvals</h3>
              <p className="text-gray-600">You have 5 payroll runs pending approval</p>
            </div>
          </div>
        );
      case 'HR Admin':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">HR Admin Dashboard</h2>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Employee Management</h3>
              <p className="text-gray-600">Manage employee records and salary structures</p>
            </div>
          </div>
        );
      case 'Employee':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">Employee Dashboard</h2>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Latest Payslip</h3>
              <p className="text-gray-600">View your latest payslip and tax details</p>
            </div>
          </div>
        );
      case 'Finance':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">Finance Dashboard</h2>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Financial Reports</h3>
              <p className="text-gray-600">Access financial reports and audit trails</p>
            </div>
          </div>
        );
      default:
        return <p>Welcome!</p>;
    }
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 bg-gray-50 p-8">
        {getDashboardContent()}
      </div>
    </div>
  );
};

export default Dashboard;