import React, { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import { logout, getAuthData } from "../../utils/auth";
import { LayoutDashboard, FileText, FolderKanban, User, ClipboardList, FileCheck, Search, Settings, LogOut } from "lucide-react";

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [auth, setAuth] = useState(getAuthData());

  useEffect(() => {
    const onStorage = () => setAuth(getAuthData());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const pageTitle = (() => {
    const p = location.pathname.replace(/\/+/g, "/");
    if (p === "/admin" || p === "/admin/") return "Dashboard Admin";
    if (p.startsWith("/admin/dokumen")) return "Dokumen";
    if (p.startsWith("/admin/jenis-dokumen")) return "Jenis Dokumen";
    if (p.startsWith("/admin/pemilik")) return "Pemilik";
    if (p.startsWith("/admin/pengajuan-skhm")) return "Pengajuan SKHM";
    if (p.startsWith("/admin/surat-keterangan")) return "Surat Keterangan";
    if (p.startsWith("/admin/track-status")) return "Track Status";
    if (p.startsWith("/admin/setting")) return "Setting";
    return "Dashboard Admin";
  })();

  const item = (to, label, Icon) => (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `flex items-center space-x-3 p-3 rounded-lg transition ${isActive ? "bg-gray-800 text-white" : "text-gray-200 hover:bg-gray-800"}`
      }
      onClick={() => { /* keep sidebar open, nothing else */ }}
    >
      <Icon size={18} />
      <span>{label}</span>
    </NavLink>
  );

  return (
    <div className="min-h-screen flex bg-gray-100 text-gray-800">
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-6 border-b border-gray-700">
          <h1 className="text-2xl font-bold text-center text-green-400">Admin Panel</h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {item("/admin", "Dashboard", LayoutDashboard)}
          {item("/admin/dokumen", "Dokumen", FileText)}
          {item("/admin/jenis-dokumen", "Jenis Dokumen", FolderKanban)}
          {item("/admin/pemilik", "Pemilik", User)}
          {item("/admin/pengajuan-skhm", "Pengajuan SKHM", ClipboardList)}
          {item("/admin/surat-keterangan", "Surat Keterangan", FileCheck)}
          {item("/admin/track-status", "Track Status", Search)}
          {item("/admin/setting", "Setting", Settings)}
        </nav>
        <button
          onClick={() => logout(navigate)}
          className="m-4 flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white p-3 rounded-lg transition"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </aside>

      <main className="flex-1 flex flex-col min-w-0">
        <header className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">{pageTitle}</h2>
          <div className="flex items-center gap-4">
            <span className="text-gray-500 text-sm hidden sm:block">
              {new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
            </span>
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold">
                {(auth?.username || "A").charAt(0).toUpperCase()}
              </div>
              <div className="leading-tight">
                <p className="text-sm font-medium text-gray-800">{auth?.username || "Admin"}</p>
                <p className="text-xs text-gray-500 uppercase">{auth?.role || "admin"}</p>
              </div>
            </div>
          </div>
        </header>
        <div className="flex-1 p-6 min-w-0 overflow-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
