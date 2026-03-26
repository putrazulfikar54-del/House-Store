"use client";

import React, { useState } from 'react';

// Data etalase disesuaikan dengan nama file di folder public/designs Anda
const civilDesigns = [
  { id: 1, title: "Rumah Minimalis Modern", category: "Fasad", img: "/designs/desain-1.jpeg.jpeg" },
  { id: 2, title: "Denah & Perspektif 3D", category: "Plan", img: "/designs/desain-2.jpeg.jpeg" },
  { id: 3, title: "Denah Rencana Lantai 1", category: "Technical", img: "/designs/desain-3.jpeg.jpeg" },
  { id: 4, title: "Interior Ruang Keluarga", category: "Interior", img: "/designs/desain-4.jpeg.jpeg" },
  { id: 5, title: "Ruang Kerja Executive", category: "Office", img: "/designs/desain-5.jpeg.jpeg" },
  { id: 6, title: "Rumah Mewah 2 Lantai", category: "Structure", img: "/designs/desain-6.jpeg.jpeg" }
];

export default function HouseStore() {
  // State untuk berpindah antara Halaman Utama dan Menu Galeri
  const [showGallery, setShowGallery] = useState(false);

  // --- 1. TAMPILAN AWAL (LANDING PAGE) ---
  if (!showGallery) {
    return (
      <main className="h-screen w-full bg-[#4A4A4A] flex flex-col justify-center items-center text-center p-6 relative overflow-hidden">
        {/* Dekorasi Sudut Arsitektur */}
        <div className="absolute top-10 left-10 w-24 h-24 border-t-2 border-l-2 border-[#F2994A] opacity-30"></div>
        <div className="absolute bottom-10 right-10 w-24 h-24 border-b-2 border-r-2 border-[#F2994A] opacity-30"></div>
        
        <div className="z-10 animate-in fade-in zoom-in duration-700">
          <h1 className="text-white text-6xl md:text-8xl font-black uppercase italic tracking-tighter mb-4">
            HOUSE<span className="text-[#F2994A]">STORE</span>
          </h1>
          <p className="text-gray-400 text-xs md:text-sm tracking-[0.5em] uppercase mb-12 font-bold">
            Civil Engineering & Architecture Hub
          </p>
          
          <button 
            onClick={() => setShowGallery(true)}
            className="group relative px-10 py-4 bg-transparent border-2 border-[#F2994A] text-[#F2994A] font-black uppercase tracking-widest overflow-hidden transition-all hover:text-white shadow-lg"
          >
            <span className="relative z-10">Masuk Ke Menu Desain</span>
            <div className="absolute inset-0 bg-[#F2994A] translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>
        </div>
      </main>
    );
  }

  // --- 2. TAMPILAN MENU DESAIN (GALERI) ---
  return (
    <main className="min-h-screen bg-[#F2F2F2] animate-in slide-in-from-bottom-4 duration-500 text-[#4A4A4A]">
      {/* Header Navigasi */}
      <nav className="bg-[#4A4A4A] p-5 border-b-4 border-[#F2994A] flex justify-between items-center sticky top-0 z-50 shadow-xl">
        <h2 className="text-white font-black italic uppercase tracking-tighter text-xl">
          HOUSE<span className="text-[#F2994A]">STORE</span>
        </h2>
        <button 
          onClick={() => setShowGallery(false)}
          className="text-[#F2994A] text-xs font-bold uppercase hover:text-white transition-colors"
        >
          ← Kembali ke Awal
        </button>
      </nav>

      {/* Konten Katalog */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <header className="mb-12 border-l-8 border-[#F2994A] pl-6">
          <h2 className="text-4xl font-black uppercase tracking-tight">Katalog Dokumen Teknis</h2>
          <p className="text-gray-500 font-medium mt-1">Gunakan file di bawah ini sebagai referensi desain konstruksi Anda.</p>
        </header>

        {/* Grid Kartu Desain */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {civilDesigns.map((item) => (
            <div key={item.id} className="bg-white group border border-gray-200 shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col">
              
              {/* Preview Gambar */}
              <div className="h-64 overflow-hidden relative bg-gray-100">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-0 left-0 bg-[#4A4A4A] text-[#F2994A] px-3 py-1 font-black text-[9px] uppercase tracking-widest">
                  {item.category}
                </div>
              </div>

              {/* Detail & Tombol */}
              <div className="p-8 flex-grow flex flex-col">
                <h3 className="text-xl font-black uppercase mb-8 leading-tight min-h-[3rem] flex items-center">
                  {item.title}
                </h3>

                <div className="mt-auto">
                  <a 
                    href={item.img} 
                    download 
                    className="flex items-center justify-center gap-3 w-full bg-[#4A4A4A] text-white py-4 text-[11px] font-black uppercase tracking-widest hover:bg-[#F2994A] transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] active:translate-y-1 active:shadow-none"
                  >
                    {/* Ikon Unduh Ukuran Normal */}
                    <svg 
                      width="16" 
                      height="16" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="3" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    Unduh File
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <footer className="bg-white py-12 text-center border-t border-gray-200 mt-10">
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.5em]">
          House Store Hub • Precision Engineering Archive © 2026
        </p>
      </footer>
    </main>
  );
}