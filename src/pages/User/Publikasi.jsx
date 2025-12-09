import React from "react";

export default function Publikasi() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h2 className="text-2xl font-bold mb-4">Publikasi</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1,2,3].map((i) => (
          <article key={i} className="bg-white rounded-xl p-5 shadow">
            <h3 className="font-semibold">Artikel {i}</h3>
            <p className="text-sm text-gray-600 mt-2">Konten singkat publikasi atau berita terkait SKHM.</p>
            <button className="mt-3 text-blue-600 text-sm font-semibold">Baca selengkapnya</button>
          </article>
        ))}
      </div>
    </div>
  );
}
