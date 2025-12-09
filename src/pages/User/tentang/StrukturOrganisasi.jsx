import React from "react";

export default function StrukturOrganisasi() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h2 className="text-2xl font-bold mb-4">Struktur Organisasi</h2>
      <div className="bg-white rounded-xl p-6 shadow text-gray-700 text-sm">
        <ul className="space-y-2">
          <li><span className="font-semibold">Kepala:</span> Nama Pejabat</li>
          <li><span className="font-semibold">Sekretaris:</span> Nama Pejabat</li>
          <li><span className="font-semibold">Bidang Layanan:</span> Tim Layanan SKHM</li>
        </ul>
      </div>
    </div>
  );
}
