import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { logout } from "../../utils/auth";

export default function UserLayout() {
  const [openTentang, setOpenTentang] = useState(false);
  const [openLayanan, setOpenLayanan] = useState(false);
  const navigate = useNavigate();
  const tentangRef = useRef(null);
  const layananRef = useRef(null);

  const closeAll = () => {
    setOpenTentang(false);
    setOpenLayanan(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (tentangRef.current && !tentangRef.current.contains(e.target)) {
        setOpenTentang(false);
      }
      if (layananRef.current && !layananRef.current.contains(e.target)) {
        setOpenLayanan(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const MenuLink = ({ to, label }) => (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `px-3 py-2 rounded-md text-sm font-medium ${isActive ? "bg-white/10 text-white" : "text-gray-100 hover:bg-white/10"}`
      }
    >
      {label}
    </NavLink>
  );

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <header className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <Link to="/user" className="font-extrabold tracking-wide">SKHM</Link>

            <nav className="hidden md:flex items-center space-x-2 relative">
              <MenuLink to="/user" label="Beranda" />

              <div className="relative" ref={tentangRef}>
                <button
                  onClick={() => { setOpenTentang((v) => !v); setOpenLayanan(false); }}
                  className="px-3 py-2 rounded-md text-sm font-medium text-gray-100 hover:bg-white/10"
                >
                  Tentang ▾
                </button>
                {openTentang ? (
                  <div className="absolute mt-2 w-56 bg-white text-gray-800 rounded-md shadow-lg p-2 z-20">
                    <NavLink onClick={closeAll} to="/user/tentang/tentang-kami" className={({isActive}) => `block px-3 py-2 rounded hover:bg-gray-100 ${isActive ? "bg-gray-100" : ""}`}>Tentang Kami</NavLink>
                    <NavLink onClick={closeAll} to="/user/tentang/visi-misi" className={({isActive}) => `block px-3 py-2 rounded hover:bg-gray-100 ${isActive ? "bg-gray-100" : ""}`}>Visi & Misi</NavLink>
                    <NavLink onClick={closeAll} to="/user/tentang/struktur-organisasi" className={({isActive}) => `block px-3 py-2 rounded hover:bg-gray-100 ${isActive ? "bg-gray-100" : ""}`}>Struktur Organisasi</NavLink>
                  </div>
                ) : null}
              </div>

              <div className="relative" ref={layananRef}>
                <button
                  onClick={() => { setOpenLayanan((v) => !v); setOpenTentang(false); }}
                  className="px-3 py-2 rounded-md text-sm font-medium text-gray-100 hover:bg-white/10"
                >
                  Layanan ▾
                </button>
                {openLayanan ? (
                  <div className="absolute mt-2 w-64 bg-white text-gray-800 rounded-md shadow-lg p-2 z-20">
                    <NavLink onClick={closeAll} to="/user/layanan/pendaftaran" className={({isActive}) => `block px-3 py-2 rounded hover:bg-gray-100 ${isActive ? "bg-gray-100" : ""}`}>Pendaftaran SKHM</NavLink>
                    <NavLink onClick={closeAll} to="/user/layanan/perpanjangan" className={({isActive}) => `block px-3 py-2 rounded hover:bg-gray-100 ${isActive ? "bg-gray-100" : ""}`}>Perpanjangan SKHM</NavLink>
                  </div>
                ) : null}
              </div>

              <MenuLink to="/user/publikasi" label="Publikasi" />

              <button
                onClick={() => logout(navigate)}
                className="ml-4 px-3 py-2 rounded-md bg-red-600 hover:bg-red-700 text-sm"
              >
                Logout
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-sm text-gray-600 flex items-center justify-between">
          <p>© {new Date().getFullYear()} SKHM</p>
          <div className="space-x-4">
            <a className="hover:text-gray-900" href="#">Kebijakan Privasi</a>
            <a className="hover:text-gray-900" href="#">Syarat & Ketentuan</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
