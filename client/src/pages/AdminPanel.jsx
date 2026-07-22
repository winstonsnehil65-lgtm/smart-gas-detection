import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  ShieldCheck,
  Users,
  FileText,
  Database,
  Download,
  Upload,
  UserCheck,
  Lock,
  RefreshCcw
} from 'lucide-react';

export const AdminPanel = () => {
  const { user } = useAuth();
  const [usersList, setUsersList] = useState([
    { id: "u1", name: "Alex Vance", email: "admin@gasguard.io", role: "Admin", department: "Safety Operations" },
    { id: "u2", name: "Dr. Sarah Chen", email: "tech@gasguard.io", role: "Technician", department: "Maintenance & Calibration" },
    { id: "u3", name: "Mark Reynolds", email: "user@gasguard.io", role: "User", department: "Lab Facility" }
  ]);

  const [auditLogs, setAuditLogs] = useState([
    { id: "LOG-1001", user: "Alex Vance (Admin)", action: "SYSTEM_INITIALIZATION", details: "GasGuard SCADA Telemetry Core Online", timestamp: new Date().toISOString() }
  ]);

  const [statusMsg, setStatusMsg] = useState('');

  const fetchAdminData = async () => {
    try {
      const uRes = await fetch('/api/admin/users');
      const uData = await uRes.json();
      if (Array.isArray(uData)) setUsersList(uData);

      const lRes = await fetch('/api/admin/audit-logs');
      const lData = await lRes.json();
      if (Array.isArray(lData)) setAuditLogs(lData);
    } catch (e) {}
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleRoleChange = async (userId, newRole) => {
    try {
      await fetch(`/api/admin/users/${userId}/role`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: newRole })
      });
      setUsersList(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
      setStatusMsg(`Updated user role to ${newRole}`);
      setTimeout(() => setStatusMsg(''), 4000);
    } catch (e) {
      setUsersList(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
    }
  };

  const handleDownloadBackup = () => {
    window.open('/api/admin/backup', '_blank');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-cyan-400" />
          Admin Governance & Database Maintenance
        </h2>
        <p className="text-xs text-slate-400 font-mono">
          User access control, audit logs, and database backup & restore console
        </p>
      </div>

      {statusMsg && (
        <div className="p-3 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-300 text-xs font-mono">
          ✅ {statusMsg}
        </div>
      )}

      {/* Database Backup & Restore Bar */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-slate-950 text-cyan-400 border border-slate-800">
            <Database className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-base text-white">Database Snapshot & Disaster Recovery</h3>
            <p className="text-xs text-slate-400 font-mono">Export or restore full JSON database schema</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <button
            onClick={handleDownloadBackup}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-400 border border-slate-700 font-bold text-xs flex items-center justify-center space-x-2 transition"
          >
            <Download className="w-4 h-4" />
            <span>Download Backup</span>
          </button>
        </div>
      </div>

      {/* User Management */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center space-x-2">
          <Users className="w-5 h-5 text-teal-400" />
          <h3 className="font-bold text-base text-white">Role-Based Access Control (RBAC)</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] border-b border-slate-800">
              <tr>
                <th className="p-3">User Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Department</th>
                <th className="p-3">Assigned Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {usersList.map(u => (
                <tr key={u.id} className="hover:bg-slate-800/40">
                  <td className="p-3 text-white font-bold">{u.name}</td>
                  <td className="p-3 text-slate-400">{u.email}</td>
                  <td className="p-3 text-slate-300">{u.department}</td>
                  <td className="p-3">
                    <select
                      value={u.role}
                      onChange={(e) => handleRoleChange(u.id, e.target.value)}
                      className="bg-slate-950 text-xs font-bold text-cyan-400 px-2 py-1 rounded border border-slate-800 focus:outline-none cursor-pointer"
                    >
                      <option value="Admin">Admin</option>
                      <option value="Technician">Technician</option>
                      <option value="User">User</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Audit Trails */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center space-x-2">
          <FileText className="w-5 h-5 text-cyan-400" />
          <h3 className="font-bold text-base text-white">System Audit Log Trail</h3>
        </div>

        <div className="space-y-2 max-h-64 overflow-y-auto font-mono text-xs">
          {auditLogs.map(log => (
            <div key={log.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-cyan-400">{log.action}</span>
                  <span className="text-[10px] text-slate-500">by {log.user}</span>
                </div>
                <p className="text-slate-300">{log.details}</p>
              </div>
              <span className="text-[10px] text-slate-500">{new Date(log.timestamp).toLocaleTimeString()}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
