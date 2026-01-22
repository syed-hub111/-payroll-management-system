// ===== File: src/components/Sidebar.jsx =====
import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Sidebar = () => {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();

  const menuItems = {
    'Super Admin': [
      { name: 'Dashboard', path: '/dashboard', icon: '📊' },
      { name: 'Organization Setup', path: '/organization', icon: '🏢' },
      { name: 'Statutory Config', path: '/statutory', icon: '⚙️' },
      { name: 'User Management', path: '/users', icon: '👥' }
    ],
    'Payroll Admin': [
      { name: 'Dashboard', path: '/dashboard', icon: '📊' },
      { name: 'Process Payroll', path: '/payroll', icon: '💰' },
      { name: 'Approvals', path: '/approvals', icon: '✅' },
      { name: 'Reports', path: '/reports', icon: '📄' }
    ],
    'HR Admin': [
      { name: 'Dashboard', path: '/dashboard', icon: '📊' },
      { name: 'Employee Management', path: '/employees', icon: '👤' },
      { name: 'Salary Structure', path: '/salary-structure', icon: '💵' },
      { name: 'Attendance', path: '/attendance', icon: '📅' }
    ],
    'Employee': [
      { name: 'Dashboard', path: '/dashboard', icon: '📊' },
      { name: 'My Payslips', path: '/payslips', icon: '💸' },
      { name: 'Tax Details', path: '/tax', icon: '📋' },
      { name: 'Leave Management', path: '/leaves', icon: '🏖️' }
    ],
    'Finance': [
      { name: 'Dashboard', path: '/dashboard', icon: '📊' },
      { name: 'Financial Reports', path: '/reports', icon: '📈' },
      { name: 'Audits', path: '/audits', icon: '🔍' },
      { name: 'Export Data', path: '/export', icon: '📤' }
    ]
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen flex flex-col">
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-2xl font-bold text-blue-400">PayrollPro</h1>
        <p className="text-xs text-gray-400 mt-1">Payroll Management System</p>
      </div>

      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-xl font-bold">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1">
            <p className="font-semibold truncate">{user?.name}</p>
            <p className="text-xs text-gray-400">{user?.role}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <p className="text-xs text-gray-500 uppercase font-semibold mb-3 px-2">Menu</p>
        {menuItems[user?.role]?.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg mb-2 transition-all duration-200 ${
              isActive(item.path)
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-gray-300 hover:bg-gray-800 hover:text-white'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-700">
        <button
          onClick={logout}
          className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          <span>🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;