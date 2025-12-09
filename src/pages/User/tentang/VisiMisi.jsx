import React from "react";

export default function VisiMisi() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h2 className="text-2xl font-bold mb-4">Visi & Misi</h2>
      <div className="bg-white rounded-xl p-6 shadow text-gray-700 text-sm">
        <p className="font-semibold">Visi</p>
        <p className="mb-4">Menjadi layanan SKHM digital yang cepat dan transparan.</p>
        <p className="font-semibold">Misi</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Menyediakan proses pengajuan yang sederhana.</li>
          <li>Memberikan pelacakan status real-time.</li>
          <li>Menjamin keamanan data pemohon.</li>
        </ul>
      </div>
    </div>
  );
}
