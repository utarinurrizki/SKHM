import React from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { logout } from "../../utils/auth";
import {
  FileText,
  FolderKanban,
  User,
  ClipboardList,
  Settings,
  FileCheck,
  Search,
  LogOut,
  LayoutDashboard,
} from "lucide-react";

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex bg-gray-100 text-gray-800">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-6 border-b border-gray-700">
          <h1 className="text-2xl font-bold text-center text-green-400">
            Admin Panel
          </h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link to="/" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-800 transition">
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </Link>
          <Link to="/dokumen" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-800 transition">
            <FileText size={18} />
            <span>Dokumen</span>
          </Link>
          <Link to="/jenis-dokumen" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-800 transition">
            <FolderKanban size={18} />
            <span>Jenis Dokumen</span>
          </Link>
          <Link to="/pemilik" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-800 transition">
            <User size={18} />
            <span>Pemilik</span>
          </Link>
          <Link to="/pengajuan-skhm" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-800 transition">
            <ClipboardList size={18} />
            <span>Pengajuan SKHM</span>
          </Link>
          <Link to="/pendaftaran-skhm" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-800 transition">
            <ClipboardList size={18} />
            <span>Pendaftaran SKHM</span>
          </Link>
          <Link to="/surat-keterangan" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-800 transition">
            <FileCheck size={18} />
            <span>Surat Keterangan</span>
          </Link>
          <Link to="/track-status" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-800 transition">
            <Search size={18} />
            <span>Track Status</span>
          </Link>
          <Link to="/setting" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-800 transition">
            <Settings size={18} />
            <span>Setting</span>
          </Link>
        </nav>
        <button
      onClick={() => logout(navigate)}   // <--- ubah jadi seperti ini
      className="m-4 flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white p-3 rounded-lg transition"
    >
      <LogOut size={18} />
      <span>Logout</span>
    </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <header className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">Dashboard Admin</h2>
          <span className="text-gray-500 text-sm">
            {new Date().toLocaleDateString("id-ID", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
        </header>

        <div className="flex-1 p-6">
          <h3 className="text-lg font-semibold mb-4">Selamat Datang di Panel Admin</h3>
          <p className="text-gray-600">
            Pilih menu di sebelah kiri untuk mulai mengelola data.
          </p>
        </div>
      </main>
    </div>
  );
}
