import React from "react";

export default function PerpanjanganSKHM() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h2 className="text-2xl font-bold mb-4">Perpanjangan SKHM</h2>
      <div className="bg-white rounded-xl p-6 shadow space-y-3 text-sm text-gray-700">
        <p>Isi nomor SKHM dan unggah berkas tambahan untuk proses perpanjangan.</p>
        <label className="block">
          <span className="text-gray-600">Nomor SKHM</span>
          <input className="mt-1 w-full p-2 border rounded-lg" placeholder="Contoh: SKHM-001" />
        </label>
        <label className="block">
          <span className="text-gray-600">Berkas Tambahan</span>
          <input type="file" className="mt-1 w-full p-2 border rounded-lg" />
        </label>
        <div className="flex justify-end pt-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Ajukan Perpanjangan</button>
        </div>
      </div>
    </div>
  );
}
