// src/pages/Galeri.jsx
import React from 'react';

// --- IMPOR GAMBAR YANG SUDAH ADA (Perang Dunia II) ---
import SeranganPearlHarbor from '/seranganpearlharbor.jpg'; 
import PertempuranTarakan from '/pertempurantarakanjpg.jpg';  
import PerjanjianKalijati from '/perjanjiankalijati.jpg'; 

// --- IMPOR GAMBAR BARU DARI PROMPT ANDA (Masa Pendudukan Jepang) ---
import PuteraEmpatSerangkai from '/puteraempatserangkai.jpg'; 
import LatihanPETA from '/peta.jpg'; 
import Fujinkai from '/fujinkai.jpg';
import Romusha from '/romusha.jpg';
import PerlawananZainalMustafa from '/perlawanan kh.zainal mustafa terhadap serkerei.jpg';
import Proklamasi from '/proklamasi.jpg';

// --- PALET WARNA (Konsisten dengan Dark Theme) ---
const COLORS = {
    background: '#192338',   // Oxford Blue
    card: '#1E2E4F90',       // Space Cadet with opacity (Digunakan sebagai background card detail)
    accent: '#8FB3E2',       // Jordy Blue (Judul)
    line: '#31487A',         // YInMn Blue (Garis)
    text: '#D9E1F1',         // Lavender (Teks Utama)
    secondaryText: '#D9E1F1', // Teks sekunder
    hoverGlow: '#8FB3E2',    // Glow effect
};

// --- Data Galeri (Didefinisikan di sini) ---
export const galeriData = [
    // --- GAMBAR MASA PERANG DUNIA II ---
    {
        id: 1,
        caption: "Serangan Jepang di Pearl Harbor (Pembuka Perang Pasifik)",
        year: "1941",
        image: SeranganPearlHarbor,  
    },
    {
        id: 2,
        caption: "Pertempuran Tarakan (Invasi awal Jepang ke Hindia Belanda)",
        year: "1942",
        image: PertempuranTarakan, 
    },
    {
        id: 3,
        caption: "Perjanjian Kalijati (Penyerahan Belanda kepada Jepang)",
        year: "1942",
        image: PerjanjianKalijati, 
    },

    // --- GAMBAR MASA PENDUDUKAN JEPANG (BARU) ---
    {
        id: 4,
        caption: "Propaganda Pusat Tenaga Rakyat (PUTERA) - Empat Serangkai",
        year: "1943",
        image: PuteraEmpatSerangkai,
    },
    {
        id: 5,
        caption: "Pelatihan semi-militer anggota PETA (Pembela Tanah Air)",
        year: "1944",
        image: LatihanPETA,
    },
    {
        id: 6,
        caption: "Anggota Fujinkai (Organisasi Wanita bentukan Jepang)",
        year: "1943",
        image: Fujinkai,
    },
    {
        id: 7,
        caption: "Pekerja paksa (Romusha) dalam pembangunan infrastruktur",
        year: "1942–1945",
        image: Romusha,
    },
    {
        id: 8,
        caption: "Ilustrasi perlawanan KH. Zainal Mustafa terhadap Kempetai",
        year: "1944",
        image: PerlawananZainalMustafa,
    },
    {
        id: 9,
        caption: "Momen bersejarah Proklamasi Kemerdekaan Indonesia",
        year: "1945",
        image: Proklamasi,
    },
];

const GaleriItem = ({ caption, year, image }) => (
    <div 
        className="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out hover:scale-[1.03] cursor-pointer"
        style={{
            border: `1px solid ${COLORS.line}`, // Border default
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.4)', // Shadow default
        }}
        // Efek Cahaya saat kursor diarahkan
        onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = `0 0 20px ${COLORS.hoverGlow}, 0 4px 15px rgba(0, 0, 0, 0.6)`;
            e.currentTarget.style.borderColor = COLORS.hoverGlow;
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.4)';
            e.currentTarget.style.borderColor = COLORS.line;
        }}
    >
        <img 
            src={image} 
            alt={caption} 
            className="w-full h-full object-cover transition duration-700 group-hover:scale-105 group-hover:opacity-80 aspect-[4/3] bg-gray-600" 
        />
        
        {/* Lapisan Overlay untuk Teks (Menggunakan warna card dari tema gelap) */}
        <div 
            className="absolute inset-0 bg-gradient-to-t flex items-end p-4"
            style={{ 
                // Mengubah warna teks dan overlay agar terlihat di tema gelap
                background: `linear-gradient(to top, ${COLORS.card} 50%, transparent)`, 
            }}
        >
            <div style={{ color: COLORS.text }}>
                <p className="text-xl font-semibold mb-0 font-serif" style={{ color: COLORS.accent }}>{caption}</p>
                <p className="text-sm font-light" style={{ color: COLORS.secondaryText }}>Tahun: {year}</p>
            </div>
        </div>
    </div>
);

const Galeri = () => {
    return (
        // BACKGROUND UTAMA: Oxford Blue (#192338)
        <div className="min-h-screen py-16" style={{ backgroundColor: COLORS.background, color: COLORS.text }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* JUDUL */}
                <h2 className="text-5xl font-extrabold text-center mb-4 font-serif border-b-4 pb-3" style={{ color: COLORS.accent, borderColor: COLORS.line }}>
                    Arsip Visual Penjajahan
                </h2>
                <p className="text-center text-lg mb-12" style={{ color: COLORS.secondaryText }}>
                    Koleksi foto, lukisan, dan peta yang mendokumentasikan masa Hindia Belanda dan Perang Dunia II di Asia Pasifik.
                </p>
                
                {/* GRID GALERI */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
                    {galeriData.map(item => (
                        <GaleriItem key={item.id} {...item} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Galeri;