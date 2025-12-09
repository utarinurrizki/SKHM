import React from "react";
import { useNavigate } from "react-router-dom";

export default function Beranda() {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <section className="relative overflow-hidden rounded-2xl">
        <div
          className="h-[360px] w-full bg-center bg-cover"
          style={{
            backgroundImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.50), rgba(0,0,0,0.55)), url('https://images.unsplash.com/photo-1519451241324-20b4ea2c4220?q=80&w=1600&auto=format&fit=crop')",
          }}
        />

        <div className="absolute inset-0 flex items-center">
          <div className="px-8 md:px-12">
            <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
              Surat Keterangan
              <br />
              Hak Milik
            </h1>
            <p className="mt-3 text-white/90 max-w-xl">
              Sistem Informasi Pengelolaan Hak Milik yang Mudah dan Cepat
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => navigate("/user/layanan/cari")}
                className="px-5 py-2.5 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700"
              >
                Cek Status
              </button>
              <button
                onClick={() => navigate("/user/layanan/pendaftaran")}
                className="px-5 py-2.5 rounded-lg border border-white/60 text-white hover:bg-white/10"
              >
                Pelajari Lebih Lanjut
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
