import React, { useEffect, useState } from "react";
import { LayoutDashboard, Users, FileText, File, ClipboardList } from "lucide-react";
import { dashboardAPI } from "../../services/api";

export default function AdminHome() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await dashboardAPI.getStats();
      setStats(response.data.data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Memuat statistik...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <LayoutDashboard size={24} className="text-blue-600" />
        <h3 className="text-2xl font-bold">Dashboard Admin</h3>
      </div>

      <p className="text-gray-600">Selamat datang di panel admin SKHM</p>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Total Users</p>
              <p className="text-3xl font-bold mt-1">{stats?.counts?.users || 0}</p>
            </div>
            <Users size={40} className="opacity-80" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Total Pemilik</p>
              <p className="text-3xl font-bold mt-1">{stats?.counts?.pemilik || 0}</p>
            </div>
            <Users size={40} className="opacity-80" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Total Pengajuan</p>
              <p className="text-3xl font-bold mt-1">{stats?.counts?.pengajuan || 0}</p>
            </div>
            <ClipboardList size={40} className="opacity-80" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm">Surat Keterangan</p>
              <p className="text-3xl font-bold mt-1">{stats?.counts?.surat_keterangan || 0}</p>
            </div>
            <FileText size={40} className="opacity-80" />
          </div>
        </div>
      </div>

      {/* Pengajuan by Status */}
      {stats?.pengajuanByStatus && stats.pengajuanByStatus.length > 0 && (
        <div className="bg-white rounded-xl shadow p-6">
          <h4 className="text-lg font-semibold mb-4">Status Pengajuan</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.pengajuanByStatus.map((item, index) => (
              <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-gray-800">{item.count}</p>
                <p className="text-sm text-gray-600 capitalize mt-1">{item.status}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Pengajuan */}
      {stats?.recentPengajuan && stats.recentPengajuan.length > 0 && (
        <div className="bg-white rounded-xl shadow p-6">
          <h4 className="text-lg font-semibold mb-4">Pengajuan Terbaru</h4>
          <div className="space-y-3">
            {stats.recentPengajuan.slice(0, 5).map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">{item.nama_pemilik}</p>
                  <p className="text-sm text-gray-600">
                    {new Date(item.created_at).toLocaleDateString('id-ID')}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${item.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                  item.status === 'processing' ? 'bg-blue-100 text-blue-700' :
                    item.status === 'approved' ? 'bg-green-100 text-green-700' :
                      'bg-red-100 text-red-700'
                  }`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
