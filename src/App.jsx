import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import LoginRegister from "./pages/LoginRegister";
import AdminLayout from "./pages/AdminDashboard/AdminLayout";
import AdminHome from "./pages/AdminDashboard/AdminHome";
import Dokumen from "./pages/AdminDashboard/Dokumen";
import JenisDokumen from "./pages/AdminDashboard/JenisDokumen";
import Pemilik from "./pages/AdminDashboard/Pemilik";
import PengajuanSKHM from "./pages/AdminDashboard/PengajuanSKHM";
import Setting from "./pages/AdminDashboard/Setting";
import SuratKeterangan from "./pages/AdminDashboard/SuratKeterangan";
import TrackStatus from "./pages/AdminDashboard/TrackStatus";
import { getAuthData } from "./utils/auth";
import UserLayout from "./pages/User/Layout";
import Beranda from "./pages/User/Beranda";
import Publikasi from "./pages/User/Publikasi";
import TentangKami from "./pages/User/tentang/Tentangkami";
import VisiMisi from "./pages/User/tentang/VisiMisi";
import StrukturOrganisasi from "./pages/User/tentang/StrukturOrganisasi";
import PendaftaranSKHM from "./pages/User/layanan/PendaftaranSKHM";
import PerpanjanganSKHM from "./pages/User/layanan/PerpanjanganSKHM";

export default function App() {
  const [auth, setAuth] = useState(getAuthData());

  // Deteksi perubahan localStorage (saat login/logout)
  useEffect(() => {
    const checkAuth = () => setAuth(getAuthData());
    window.addEventListener("storage", checkAuth);
    return () => window.removeEventListener("storage", checkAuth);
  }, []);

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />
        <Route
          path="/login"
          element={<LoginRegister />}
        />
        <Route
          path="/admin"
          element={
            auth && auth.role === "admin" ? (
              <AdminLayout />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        >
          <Route index element={<AdminHome />} />
          <Route path="dokumen" element={<Dokumen />} />
          <Route path="jenis-dokumen" element={<JenisDokumen />} />
          <Route path="pemilik" element={<Pemilik />} />
          <Route path="pengajuan-skhm" element={<PengajuanSKHM />} />
          <Route path="surat-keterangan" element={<SuratKeterangan />} />
          <Route path="track-status" element={<TrackStatus />} />
          <Route path="setting" element={<Setting />} />
        </Route>
        <Route
          path="/user"
          element={
            auth && auth.role === "user" ? (
              <UserLayout />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        >
          <Route index element={<Beranda />} />
          <Route path="publikasi" element={<Publikasi />} />
          <Route path="tentang">
            <Route path="tentang-kami" element={<TentangKami />} />
            <Route path="visi-misi" element={<VisiMisi />} />
            <Route path="struktur-organisasi" element={<StrukturOrganisasi />} />
          </Route>
          <Route path="layanan">
            <Route path="pendaftaran" element={<PendaftaranSKHM />} />
            <Route path="perpanjangan" element={<PerpanjanganSKHM />} />
            {/* CariLayanan route removed - file doesn't exist */}
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}
