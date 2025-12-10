import React, { useState } from 'react'; 
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false); 
    const location = useLocation();

    const navItems = [
        { name: "Beranda", path: "/" },
        { name: "Linimasa", path: "/timeline" },
        { name: "Organisasi", path: "/organisasi" },
        { name: "Dampak", path: "/dampak" },
        { name: "Tokoh", path: "/tokoh" },
        { name: "Galeri", path: "/galeri" },
    ];

    const isActive = (path) => location.pathname === path || (path === '/' && location.pathname === '/beranda');
    const activeColor = '#8FB3E2'; // Warna aksen Anda
    const navBgColor = '#052659'; // Warna Latar Belakang Navbar

    // Fungsi untuk menutup menu setelah navigasi
    const handleNavigation = () => {
        setIsOpen(false);
    };

    return (
        <>
            {/* 1. NAVBAR UTAMA (Fixed) */}
            <nav 
                className="fixed top-0 left-0 w-full z-30 shadow-md backdrop-blur-sm"
                style={{ backgroundColor: navBgColor }}
            > 
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">

                    {/* Logo di Kiri */}
                    <Link 
                        to="/" 
                        className="text-3xl font-bold text-white tracking-wider font-serif hover:text-red-500 transition duration-300"
                        onClick={handleNavigation}
                    >
                        FajarTirani.id
                    </Link>

                    {/* DESKTOP MENU (Hidden di mobile) */}
                    <div className="space-x-8 hidden md:flex items-center">
                        {navItems.map((item) => {
                            const active = isActive(item.path);
                            return (
                                <Link
                                    key={item.name}
                                    to={item.path}
                                    className={`
                                        transition duration-300 text-lg font-medium tracking-wide relative pb-1
                                        ${active ? 'text-white' : 'text-gray-400'} 
                                        hover:text-white 
                                    `}
                                    style={active ? { 
                                        borderBottom: `2px solid ${activeColor}` 
                                    } : {}}
                                >
                                    {item.name}
                                </Link>
                            );
                        })}
                    </div>

                    {/* MOBILE MENU BUTTON (Muncul di mobile) */}
                    <div className="md:hidden flex items-center">
                        <button 
                            onClick={() => setIsOpen(true)} // Selalu buka ketika tombol diklik
                            type="button" 
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white transition duration-300"
                            aria-controls="mobile-menu"
                            aria-expanded={isOpen}
                        >
                            <span className="sr-only">Open main menu</span>
                            {/* Ikon Hamburger */}
                            <svg 
                                className="h-6 w-6" 
                                xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                </div>
            </nav>

            {/* 2. MOBILE SIDEBAR OVERLAY (The Drawer) */}
            
            {/* Background Overlay (Click to Close) */}
            {isOpen && (
                <div 
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden transition-opacity duration-300"
                    onClick={handleNavigation} // Klik di luar menu akan menutup
                    aria-hidden="true"
                />
            )}

            {/* Sidebar Panel */}
            <div
                className={`
                    fixed top-0 left-0 h-full w-64 md:hidden z-50 shadow-2xl transform transition-transform duration-300 ease-in-out
                    ${isOpen ? 'translate-x-0' : '-translate-x-full'}
                `}
                style={{ backgroundColor: navBgColor }}
            >
                <div className="p-4 flex flex-col h-full">
                    {/* Header Sidebar (Logo dan Tombol Tutup) */}
                    <div className="flex justify-between items-center mb-6 h-16">
                        <Link 
                            to="/" 
                            className="text-2xl font-bold text-white tracking-wider font-serif"
                            onClick={handleNavigation}
                        >
                            FajarTirani
                        </Link>
                        <button 
                            onClick={handleNavigation} 
                            className="text-gray-400 hover:text-white transition duration-200"
                        >
                            {/* Ikon Silang untuk Menutup */}
                            <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Navigasi Link di Sidebar */}
                    <div className="flex flex-col space-y-2">
                        {navItems.map((item) => {
                            const active = isActive(item.path);
                            return (
                                <Link
                                    key={item.name}
                                    to={item.path}
                                    onClick={handleNavigation} // Tutup menu setelah klik
                                    className={`
                                        flex items-center px-4 py-3 rounded-md text-base font-medium transition duration-200
                                        ${active 
                                            ? 'text-white border-l-4' 
                                            : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                                        }
                                    `}
                                    style={active ? { borderColor: activeColor, backgroundColor: '#1E2E4F' } : {}}
                                >
                                    {/* Anda bisa menambahkan ikon di sini jika diinginkan */}
                                    {item.name}
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;