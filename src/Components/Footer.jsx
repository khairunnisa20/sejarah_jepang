// Footer.jsx
import React from 'react';

const Footer = () => {
    // Definisi warna yang konsisten dengan tema Anda (Jika diperlukan)
    const FOOTER_COLOR = '#052659'; 

    return (
        // 1. Tambahkan 'w-full' dan 'min-w-full' untuk memastikan lebar penuh di semua perangkat.
        // 2. Gunakan 'py-4' untuk padding vertikal dan 'px-4' untuk padding horizontal.
        <footer className="w-full text-white py-4 px-4" style={{ backgroundColor: FOOTER_COLOR }}> 
            <div className="container mx-auto">
                
                {/* KONTEN UTAMA */}
                <div className="text-center text-sm">
                    &copy; {new Date().getFullYear()} IndoHistory. All rights reserved.
                </div>
                
                {/* Anda dapat menambahkan tautan atau info tambahan di sini, misalnya: */}
                {/* <div className="flex justify-center space-x-4 mt-2">
                    <a href="#privacy" className="hover:text-gray-300 text-xs">Privacy Policy</a>
                    <a href="#terms" className="hover:text-gray-300 text-xs">Terms of Service</a>
                </div>
                */}

            </div>
        </footer>
    );
};

export default Footer;