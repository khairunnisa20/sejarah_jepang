// Home.jsx - Gunakan h-full dan Z-index Tinggi
import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    // Definisi warna kustom
    const primaryColor = '#31487A'; // Biru Tua
    const heroImageUrl = "/Background2.jpg";

    // Gaya tombol dasar: Transparan di dalam, border tebal dengan warna #31487A
    const baseButtonStyle = `
        px-8 py-3 text-lg font-semibold rounded-lg transition duration-300 shadow-xl
        border-2 
        border-[${primaryColor}] 
        text-white
        bg-transparent
        hover:bg-[${primaryColor}] 
        hover:text-white
        hover:border-transparent
    `;
    
    // CATATAN: Karena Tailwind mungkin tidak mem-parsing string warna kustom
    // dalam kurung siku dengan baik untuk efek hover/border, 
    // saya akan menggunakan warna yang lebih dekat dari palet Tailwind 
    // (atau Anda perlu menambahkan warna kustom #31487A ke tailwind.config.js Anda).
    // Saya akan menggunakan 'blue-800' sebagai pengganti #31487A untuk memastikan kompatibilitas Tailwind.

    const buttonClass = `
        px-8 py-3 text-lg font-semibold rounded-lg transition duration-300 shadow-xl 
        border-2 border-blue-800 text-blue-300 bg-transparent 
        hover:bg-blue-800 hover:text-white
    `;
    
    // Jika Anda telah menambahkan '#31487A' ke tailwind.config.js sebagai 'colors.primaryBlue', Anda bisa menggunakan:
    // const buttonClass = 'px-8 py-3 text-lg font-semibold rounded-lg transition duration-300 shadow-xl border-2 border-primaryBlue text-primaryBlue bg-transparent hover:bg-primaryBlue hover:text-white';


    return (
        <div className="w-full h-screen">
            
            <section
                className="relative h-screen w-full flex items-center justify-center text-center p-4"
                style={{
                    backgroundImage: `url(${heroImageUrl})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'grayscale(30%) contrast(120%)'
                }}
            >
                {/* Overlay gelap - Z-index rendah (z-10) */}
                <div className="absolute inset-0 bg-gray-900 opacity-70 z-10"></div>

                {/* Konten Hero - Z-index tinggi (z-20) untuk tampilan utama */}
                <div className="relative z-20 max-w-4xl mx-auto text-white">
                    <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight font-serif uppercase tracking-wide">
                        Fajar dan Tirani: Pendudukan Jepang (1942–1945)
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 font-light">
                        Mengeksplorasi periode singkat yang menentukan, dari propaganda "Saudara Tua" hingga penderitaan Romusha, yang justru menjadi landasan awal kemerdekaan Indonesia.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                        
                        {/* Tombol Lihat Linimasa Perjuangan */}
                        <Link
                            to="/timeline"
                            className={buttonClass}
                        >
                            Lihat Linimasa Perjuangan
                        </Link>
                        
                        {/* Tombol Kenali Para Tokoh */}
                        <Link
                            to="/tokoh"
                            className={buttonClass}
                        >
                            Kenali Para Tokoh
                        </Link>
                        
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;