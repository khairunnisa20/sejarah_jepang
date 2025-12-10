// src/pages/Tokoh.jsx
import React from 'react';

// --- IMPOR GAMBAR YANG SUDAH ADA ---
import JenderalHidekiTojo from '/Jenderal Hideki Tojo.jpg';
import LaksamanaIsorokuYamamoto from '/Laksamana Isoroku Yamamoto.jpg';
import AdmiralChuichiNagumo from '/Admiral Chuichi Nagumo.jpg';
import JenderalArchibaldWavell from '/Jenderal Archibald Wavell.jpg'
import GubernurJenderalAlidiusTjardaVanStarkenborghStachouwer from '/Gubernur Jenderal Alidius Tjarda van Starkenborgh Stachouwer.jpg';
import JenderalMoichiroYamamoto from '/Jenderal Moichiro Yamamoto.jpg';
import Sukarno from '/Sukarno.jpg';
import MohammadHatta from '/Mohammad Hatta.jpg';
import RadjimanWedyodiningrat from '/Radjiman Wedyodiningrat.jpg';
import SutanSjahrir from '/Sutan Sjahrir.jpg';
import ChairulSaleh from '/Chairul Saleh.jpg';
import LaksamanaMudaMaedaTadashi from '/laksamanatadashimaeda.jpg';
import AdamMalik from '/Adam Malik.jpg';
import LordMountbatten from '/lordmountbatten.jpg';
import CharlesvanderPlas from '/Dr. Charles van der Plas.jpg';
import HubertusJvanMook from '/Dr. Hubertus J. van Mook.jpg';
import KHZainalMustafa from '/KH. Zainal Mustafa.jpg';


// --- PALET WARNA (Konsisten dengan Dark Theme) ---
const COLORS = {
    background: '#192338',   // Oxford Blue
    card: '#1E2E4F90',       // Space Cadet with opacity
    accent: '#8FB3E2',       // Jordy Blue (Judul, Aksen Menyala)
    line: '#31487A',         // YInMn Blue (Garis)
    text: '#D9E1F1',         // Lavender (Teks Utama)
    secondaryText: '#D9E1F1', // Teks sekunder (tetap terang)
    hoverGlow: '#8FB3E2',    // Glow effect
};

// --- Data Tokoh (Total 17 Tokoh) ---
const tokohData = [
    // -------------------------------------------------------------------------
    // 4 Tokoh Jepang/Sekutu yang Sudah Ada
    // -------------------------------------------------------------------------
    {
        id: 1,
        name: "Jenderal Hideki Tojo",
        role: "Perdana Menteri Jepang",
        era: "Tahun 1941 hingga 1944",
        description: "Seorang jenderal dan negarawan Jepang yang menjabat sebagai Perdana Menteri Jepang dari tahun 1941 hingga 1944, selama Perang Dunia II.",
        detailUrl: "https://id.wikipedia.org/wiki/Hideki_Tojo", 
        image: JenderalHidekiTojo, 
    },
    {
        id: 2,
        name: "Laksamana Isoroku Yamamoto",
        role: "Komandan Angkatan Laut Kekaisaran Jepang",
        era: "Selama 4 tahun pertama Perang Dunia II",
        description: "Komandan Angkatan Laut Kekaisaran Jepang yang merencanakan serangan Pearl Harbor dan memimpin armada selama 4 tahun pertama Perang Dunia II.",
        detailUrl: "https://id.wikipedia.org/wiki/Isoroku_Yamamoto", 
        image: LaksamanaIsorokuYamamoto, 
    },
    {
        id: 3,
        name: "Admiral Chuichi Nagumo",
        role: "Perwira Angkatan Laut Jepang",
        era: "Selama Perang Dunia II",
        description: "Perwira Angkatan Laut Jepang yang memimpin gugus tugas kapal induk yang menyerang Pearl Harbor, dan terlibat dalam pertempuran di Pasifik.",
        detailUrl: "https://id.wikipedia.org/wiki/Ch%C5%ABichi_Nagumo", 
        image: AdmiralChuichiNagumo, 
    },
    {
        id: 4,
        name: "Jenderal Archibald Wavell",
        role: "Komandan ABDACOM",
        era: "Perang Dunia Kedua",
        description: "Seorang perwira senior Angkatan Darat Inggris dan komandan ABDACOM (komando gabungan Sekutu) yang bertugas mempertahankan Asia Tenggara dari invasi Jepang.",
        detailUrl: "https://id.wikipedia.org/wiki/Archibald_Wavell,_1st_Earl_Wavell", 
        image: JenderalArchibaldWavell, 
    },
    {
        id: 5,
        name: "Gubernur Jenderal Alidius Tjarda van Starkenborgh Stachouwer",
        role: "Gubernur Jenderal terakhir Hindia Belanda",
        era: "7 Maret 1888 – 16 Agustus 1978",
        description: "Seorang bangsawan dan negarawan Belanda, ia dikenal sebagai gubernur jenderal terakhir Hindia Belanda.",
        detailUrl: "https://id.wikipedia.org/wiki/Alidius_Tjarda_van_Starkenborgh_Stachouwer",
        image: GubernurJenderalAlidiusTjardaVanStarkenborghStachouwer, 
    },
    {
        id: 6,
        name: "Jenderal Moichiro Yamamoto",
        role: "Komandan Angkatan Darat pemerintahan militer Jepang",
        era: "8 Oktober 1898–13 Mei 1978",
        description: "Komandan Angkatan Darat pemerintahan militer Jepang (Gunseikan) di Hindia Belanda pada tahun 1943–1945.",
        detailUrl: "https://id.wikipedia.org/wiki/Moichiro_Yamamoto#:~:text=Letnan%20Jenderal%20Moichiro%20Yamamoto%20(%E5%B1%B1%E6%9C%AC,parlemen%20Jepang%20pada%20tahun%201965.",
        image: JenderalMoichiroYamamoto, 
    },
    {
        id: 7,
        name: "Sukarno",
        role: "Seorang Negarawan, Orator, dan Presiden Indonesia Pertama",
        era: "Tahun 1945 sampai 1967",
        description: "Seorang Negarawan, Orator, dan Presiden Indonesia Pertama yang menjabat sejak tahun 1945 sampai 1967.",
        detailUrl: "https://id.wikipedia.org/wiki/Soekarno",
        image: Sukarno, 
    },
    {
        id: 8,
        name: "Mohammad Hatta",
        role: "Seorang Negarawan, Konseptor dan Ekonom yang menjabat sebagai Wakil Presiden Indonesia Pertama",
        era: "sejak 1945 hingga 1956",
        description: "Seorang Negarawan, Konseptor dan ekonom yang menjabat sebagai Wakil Presiden Indonesia Pertama sejak 1945 hingga pengunduran dirinya pada 1956.",
        detailUrl: "https://id.wikipedia.org/wiki/Mohammad_Hatta",
        image: MohammadHatta, 
    },
    {
        id: 9,
        name: "Radjiman Wedyodiningrat",
        role: "Seorang Dokter dan salah satu tokoh pendiri Indonesia",
        era: "21 April 1879 – 20 September 1952",
        description: "Seorang Dokter yang juga merupakan salah satu tokoh pendiri Indonesia.",
        detailUrl: "https://id.wikipedia.org/wiki/Radjiman_Wedyodiningrat",
        image: RadjimanWedyodiningrat, 
    },
    {
        id: 10,
        name: "Sutan Sjahrir",
        role: "Perdana Menteri pertama Indonesia",
        era: "Tahun 1945 hingga 1947",
        description: "Seorang Negarawan dan Pemimpin Kemerdekaan Indonesia yang menjabat sebagai Perdana Menteri pertama Indonesia dari tahun 1945 hingga 1947.",
        detailUrl: "https://id.wikipedia.org/wiki/Sutan_Sjahrir",
        image: SutanSjahrir, 
    },
    {
        id: 11,
        name: "Chairul Saleh",
        role: "Seorang Pejuang dan Tokoh Politik Indonesia",
        era: "13 September 1916 – 8 Februari 1967",
        description: "Seorang Pejuang dan Tokoh Politik Indonesia yang pernah menjabat sebagai Wakil Perdana Menteri, Menteri, dan Ketua MPRS dari Tahun 1957 sampai 1966.",
        detailUrl: "http://id.wikipedia.org/wiki/Chaerul_Saleh",
        image: ChairulSaleh, 
    },
    {
        id: 12,
        name: "Laksamana Muda Maeda Tadashi",
        role: "Seorang Perwira Tinggi Angkatan Laut Kekaisaran Jepang",
        era: "Perang Pasifik",
        description: "Seorang Perwira Tinggi Angkatan Laut Kekaisaran Jepang pada masa Perang Pasifik.",
        detailUrl: "https://id.wikipedia.org/wiki/Tadashi_Maeda",
        image: LaksamanaMudaMaedaTadashi, 
    },
    {
        id: 13,
        name: "Adam Malik",
        role: "Wakil Presiden Ketiga",
        era: "22 Juli 1917 – 5 September 1984",
        description: "Seorang Politikus Indonesia dan mantan Jurnalis yang menjabat sebagai Wakil Presiden Ketiga.",
        detailUrl: "https://id.wikipedia.org/wiki/Adam_Malik",
        image: AdamMalik, 
    },
    {
        id: 14,
        name: "Lord Mountbatten",
        role: "Komandan Tertinggi Sekutu di Asia Tenggara",
        era: "25 Juni 1900 – 27 Agustus 1979",
        description: "Seorang Negarawan Britania Raya, perwira Angkatan Laut Britania Raya, dan kerabat dekat keluarga Kerajaan Inggris.",
        detailUrl: "https://id.wikipedia.org/wiki/Louis_Mountbatten",
        image: LordMountbatten, 
    },
    {
        id: 15,
        name: "Dr. Charles van der Plas",
        role: "Gubernur Negara bagian Jawa Timur",
        era: "Tahun 1936 hingga 1941",
        description: "Seorang Administrator di Pemerintahan Kolonial Hindia Belanda yang menjabat sebagai Gubernur Negara bagian Jawa Timur dari Tahun 1936 hingga 1941.",
        detailUrl: "https://en.wikipedia.org/wiki/Charles_van_der_Plas",
        image: CharlesvanderPlas, 
    },
    {
        id: 16,
        name: "Dr. Hubertus J. van Mook",
        role: "Letnan Gubernur Jenderal Hindia Belanda",
        era: "30 Mei 1894 – 10 Mei 1965",
        description: "Administrator Belanda di Hindia Belanda. Selama Revolusi Nasional Indonesia, ia menjabat sebagai Letnan Gubernur Jenderal Hindia Belanda dari tahun 1942 hingga 1948.",
        detailUrl: "https://id.wikipedia.org/wiki/Hubertus_Johannes_van_Mook",
        image: HubertusJvanMook, 
    },
    {
        id: 17,
        name: "KH. Zainal Mustafa",
        role: "Pemimpin sebuah Pesantren di Tasikmalaya dan Pejuang Islam pertama di Jawa Barat",
        era: "1942–1945",
        description: "Pemimpin sebuah Pesantren di Tasikmalaya dan Pejuang Islam pertama dari Jawa Barat yang mengadakan Pemberontakan terhadap Pemerintahan Jepang.",
        detailUrl: "https://id.wikipedia.org/wiki/Zainal_Mustafa",
        image: KHZainalMustafa, 
    },
];

// Menerima props 'detailUrl'
const TokohCard = ({ name, role, era, description, image, detailUrl }) => (
    <div 
        className="p-6 rounded-lg shadow-2xl transition-all duration-300 ease-in-out hover:scale-[1.03] flex flex-col overflow-hidden"
        style={{
            backgroundColor: COLORS.card,
            border: `1px solid ${COLORS.line}`,
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.4)',
        }}
        onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = `0 0 20px ${COLORS.hoverGlow}, 0 4px 15px rgba(0, 0, 0, 0.6)`;
            e.currentTarget.style.borderColor = COLORS.hoverGlow;
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.4)';
            e.currentTarget.style.borderColor = COLORS.line;
        }}
    >
        {/* Kontainer Gambar */}
        <div className="h-56 bg-gray-200 overflow-hidden rounded-md mb-4 border" style={{ borderColor: COLORS.line }}>
            <img 
                src={image} 
                alt={`Foto ${name}`} 
                className="w-full h-full object-cover grayscale transition duration-700 hover:grayscale-0" 
            />
        </div>
        
        {/* Detail Teks */}
        <div className="flex-grow">
            <h3 className="text-2xl font-bold mb-1 font-serif" style={{ color: COLORS.accent }}>{name}</h3>
            <p className="text-sm font-semibold mb-2 uppercase tracking-wider" style={{ color: COLORS.secondaryText }}>{role}</p>
            <p className="text-xs mb-4 italic" style={{ color: COLORS.secondaryText }}>Masa: {era}</p>
            <p className="line-clamp-3" style={{ color: COLORS.text }}>{description}</p>
        </div>
        
        {/* Tombol Detail (Diubah menjadi tag <a>) */}
        <a 
            // Menggunakan detailUrl yang diterima melalui props
            href={detailUrl || '#'} 
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 pt-3 border-t text-left font-medium text-sm inline-block" 
            style={{ color: COLORS.accent, borderColor: COLORS.line }}
        >
            Baca Selengkapnya &rarr;
        </a>
    </div>
);

const Tokoh = () => {
    return (
        // BACKGROUND UTAMA: Oxford Blue (#192338)
        <div className="min-h-screen py-16" style={{ backgroundColor: COLORS.background, color: COLORS.text }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* JUDUL */}
                <h2 className="text-5xl font-extrabold text-center mb-4 font-serif border-b-4 pb-3" style={{ color: COLORS.accent, borderColor: COLORS.line }}>
                    Tokoh dalam Sejarah Kolonial & Perang Dunia II
                </h2>
                <p className="text-center text-lg mb-12" style={{ color: COLORS.secondaryText }}>
                    Figur-figur kunci yang membentuk peristiwa dari masa pergerakan nasional hingga pendudukan Jepang.
                </p>
                
                {/* GRID KARTU */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8"> {/* Mengubah layout menjadi 5 kolom untuk menampung lebih banyak data */}
                    {tokohData.map(tokoh => (
                        // Meneruskan semua properti termasuk detailUrl ke TokohCard
                        <TokohCard key={tokoh.id} {...tokoh} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Tokoh;