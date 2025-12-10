// Pages/Organisasi.jsx

// 1. IMPOR GAMBAR DI SINI
import PetaImage from '/Petaa.jpg'; // *** PASTIKAN PATH INI BENAR! ***
import HeihoImage from '/heiho.jpg';
import JibakutaiImage from '/jibakutai.jpg';
import PuteraImage from '/putera.jpg';
import JawaHokokaiImage from '/jawa hokokai.jpg';
import SeinendanImage from '/Seinendan.jpg';
import FujinkaiImage from '/fujinkai.jpg';
import KeibodanImage from '/keibodan.jpg';
import GakutotaiImage from '/gakutotai.jpg';
import KempeitaiImage from '/kempeitai.jpeg';

import React from 'react';

const Organisasi = () => {
    // Palet Warna yang Diambil dari Palet Biru Gelap:
    // Darkest: #192338 (Oxford Blue) -> Background Halaman
    // Dark: #1E2E4F (Space Cadet) -> Background Kartu (dengan opacity)
    // Accent/Line: #31487A (YInMn Blue) -> Garis pemisah
    // Light Accent: #8FB3E2 (Jordy Blue) -> Judul dan Aksen Menyala
    // Text/White: #D9E1F1 (Lavender) -> Teks Utama

    // URL Wikipedia umum tentang Pendudukan Jepang (dapat disesuaikan)
    const BASE_URL = "https://id.wikipedia.org/wiki/Pendudukan_Jepang_di_Hindia_Belanda";

    const organisasiData = [
        {
            name: 'Pembela Tanah Air (PETA)',
            type: 'Militer',
            image: PetaImage, // <--- GAMBAR PETA SUDAH DIMASUKKAN
            detailUrl: 'https://id.wikipedia.org/wiki/Pembela_Tanah_Air', // <-- URL SPESIFIK UNTUK PETA
            details: [
                { title: 'Tujuan', description: 'Mendirikan kekuatan pertahanan lokal yang terdiri dari penduduk pribumi di bawah komando Jepang, guna menghadapi kemungkinan invasi Sekutu ke Hindia Belanda.' },
                { title: 'Pembentukan', description: 'Didirikan pada  3 Oktober 1943 sebagai tentara sukarela berdasarkan maklumat Osamu Seirei No. 44.' },
                { title: 'Fungsi', description: 'Menciptakan kader-kader militer yang terdidik dan siap tempur yang memimpin dan membentuk institusi pertahanan negara setelah kemerdekaan.' },
            ]
        },
        {
            name: 'Heiho (Barisan Cadangan Prajurit)',
            type: 'Militer/Pembantu',
            image: HeihoImage, // Placeholder untuk organisasi lain
            detailUrl: 'https://id.wikipedia.org/wiki/Heiho', // Default
            details: [
                { title: 'Tujuan', description: 'Menyediakan tenaga pembantu militer (auxiliary troops) bagi Angkatan Darat dan Angkatan Laut Kekaisaran Jepang untuk membantu pekerjaan kasar, logistik, dan bertempur di garis depan dalam Perang Pasifik.' },
                { title: 'Pembentukan', description: 'Dibentuk berdasarkan instruksi Markas Besar Kekaisaran Jepang Bagian Angkatan Darat pada 2 September 1942.' },
                { title: 'Fungsi', description: 'Menjadi tenaga kerja pendukung yang diintegrasikan langsung ke dalam unit-unit militer Jepang.' },
            ]
        },
        {
            name: 'Jibakutai (Pasukan Berani Mati)',
            type: 'Militer',
            image: JibakutaiImage, 
            detailUrl: 'https://id.wikipedia.org/wiki/Jibakutai', // Default
            details: [
                { title: 'Tujuan', description: 'Strategi bunuh diri dan Melawan sekutu.' },
                { title: 'Pembentukan', description: 'Jibakutai dibentuk di Indonesia pada tanggal 8 Desember 1944 bertepatan dengan peringatan tiga tahun Perang Asia Timur Raya.' },
                { title: 'Fungsi', description: 'sebagai pasukan pendukung (pasukan kelas dua) yang dipersiapkan untuk melakukan tindakan nekat atau bom bunuh diri guna menghancurkan benteng pertahanan musuh (Sekutu) dalam situasi yang sangat mendesak.' },
            ]
        },
        {
            name: 'Putera (Pusat Tenaga Rakyat)',
            type: 'Politik/Propaganda',
            image: PuteraImage, 
            detailUrl: 'https://id.wikipedia.org/wiki/Pusat_Tenaga_Rakyat', // Default
            details: [
                { title: 'Tujuan Utama', description: 'Organisasi ini didirikan sebagai alat propaganda untuk menarik simpati rakyat Indonesia agar mau membantu Jepang memenangkan Perang Pasifik melawan Sekutu.' },
                { title: 'Pembentukan', description: 'Organisasi ini didirikan pada bulan Maret 1943, sebagai pengganti gerakan 3A yang dianggap gagal memenuhi tujuannya.' },
                { title: 'Fungsi', description: 'Sebagai wadah propaganda Jepang untuk mobilisasi rakyat, yang pada kenyataannya dimanfaatkan oleh pemimpin nasionalis (Empat Serangkai) sebagai sarana untuk menyebarkan semangat nasionalisme dan mempersiapkan mental rakyat Indonesia menuju kemerdekaan.' },
            ]
        },
        {
            name: 'Jawa Hokokai (Himpunan Kebaktian Jawa)',
            type: 'Politik/Mobilisasi',
            image: JawaHokokaiImage, 
            detailUrl: 'https://id.wikipedia.org/wiki/Hokokai', // Default
            details: [
                { title: 'Tujuan', description: 'Untuk penghimpunan tenaga rakyat, baik secara lahir ataupun batin sesuai dengan hokosishin (semangat kebaktian).' },
                { title: 'Pembentukan', description: 'Perkumpulan yang dibentuk oleh Jepang pada 8 Januari 1944 sebagai pengganti Pusat Tenaga Rakyat.' },
                { title: 'Fungsi', description: 'Mengontrol dan memobilisasi seluruh sumber daya dan rakyat di Jawa secara total untuk kepentingan perang Jepang, berbeda dengan PUTERA yang masih memberikan ruang gerak bagi tokoh nasional.' },
            ]
        },
        {
            name: 'Seinendan (Barisan Pemuda)',
            type: 'Semi-Militer/Sosial',
            image: SeinendanImage, 
            detailUrl: 'https://id.wikipedia.org/wiki/Seinendan', // Default
            details: [
                { title: 'Tujuan', description: 'Untuk mendidik dan melatih para pemuda agar dapat mempertahankan tanah airnya dengan kekuatan sendiri.' },
                { title: 'Pembentukan', description: 'Dibentuk pada tanggal 9 Maret 1943 oleh tentara Jepang di Indonesia.' },
                { title: 'Fungsi', description: 'Melatih dan mempersiapkan setengah juta pemuda Indonesia secara semi-militer untuk dijadikan tenaga cadangan dan pendukung militer Jepang dalam menghadapi Sekutu.' },
            ]
        },
        {
            name: 'Fujinkai (Barisan Wanita)',
            type: 'Sosial',
            image: FujinkaiImage, 
            detailUrl: 'https://id.wikipedia.org/wiki/Fujinkai', // Default
            details: [
                { title: 'Tujuan', description: 'Memobilisasi dan menyatukan seluruh kekuatan perempuan di Indonesia (khususnya Jawa) agar terlibat aktif dalam mendukung upaya perang Jepang, terutama di garis belakang (home front).' },
                { title: 'Pembentukan', description: 'Organisasi ini dibentuk bulan Agustus 1943.' },
                { title: 'Fungsi', description: 'Memobilisasi total tenaga dan semangat kaum perempuan Indonesia (usia 15 tahun ke atas) untuk menjadi tulang punggung logistik, dukungan sosial-ekonomi (penghematan dan produksi), serta pertahanan garis belakang bagi upaya perang Kekaisaran Jepang.' },
            ]
        },
        {
            name: 'Keibodan (Barisan Pembantu Polisi)',
            type: 'Keamanan',
            image: KeibodanImage, 
            detailUrl: 'https://id.wikipedia.org/wiki/Keibodan', // Default
            details: [
                { title: 'Tujuan', description: 'Membantu polisi Jepang dalam menjalankan tugas keamanan dan ketertiban. Memberikan pelatihan semi-militer kepada para pemuda Indonesia untuk membela tanah air dari gangguan musuh.' },
                { title: 'Pembentukan', description: 'Dibentuk pada tanggal 29 April 1943.' },
                { title: 'Fungsi', description: 'Menyediakan pasukan semi-militer yang massal dari kalangan pemuda dewasa (20-35 tahun) untuk membantu dan menjalankan tugas kepolisian, sekaligus menjadi sumber cadangan tenaga terlatih bagi kepentingan militer Jepang.' },
            ]
        },
        {
            name: 'Gakutotai (Laskar Pelajar)',
            type: 'Semi-Militer/Pendidikan',
            image: GakutotaiImage, 
            detailUrl: 'https://id.wikipedia.org/wiki/Gakutotai', // Default
            details: [
                { title: 'Tujuan', description: 'Menciptakan Serdadu Cadangan dan Mempersiapkan Tenaga Pendukung' },
                { title: 'Pembentukan', description: 'Dibentuk dari siswa sekolah menengah di wilayah yang diduduki Kekaisaran Jepang, seperti Korea, Tiongkok, Malaya, Burma, dan Hindia Belanda (sekarang Indonesia).' },
                { title: 'Fungsi', description: 'Mengubah sekolah menjadi markas semi-militer untuk melatih pelajar usia sekolah menengah menjadi serdadu cadangan (putra) dan personel pendukung logistik/medis (putri) yang loyal untuk memenuhi kebutuhan Angkatan Darat Kekaisaran Jepang.' },
            ]
        },
        {
            name: 'Kempeitai (Barisan Polisi Rahasia)',
            type: 'Keamanan/Intelijen',
            image: KempeitaiImage, 
            detailUrl: 'https://id.wikipedia.org/wiki/Kempeitai', // Default
            details: [
                { title: 'Tujuan', description: 'untuk menjadi polisi militer Angkatan Darat Kekaisaran Jepang (IJA) yang luas dan serbaguna, dengan tugas utama menegakkan hukum militer dan menjaga keamanan negara, baik di dalam Jepang maupun di wilayah pendudukan.' },
                { title: 'Pembentukan', description: 'Didirikan pada tahun 1881 selama era Meiji.' },
                { title: 'Fungsi', description: 'Bertindak sebagai polisi militer, polisi rahasia, dan badan intelijen serbaguna Kekaisaran Jepang, dengan peran utama menegakkan kontrol politik dan militer secara brutal di dalam angkatan bersenjata dan di seluruh wilayah pendudukan.' },
            ]
        },
    ];

    return (
        // BACKGROUND UTAMA: Oxford Blue (#192338)
        <div className="min-h-screen pb-12" style={{ backgroundColor: '#192338', color: '#D9E1F1' }}>
            <div className="container mx-auto px-4 py-12">
                <h1 className="text-4xl font-extrabold text-center mb-12 border-b-4 pb-3" style={{ color: '#8FB3E2', borderColor: '#31487A' }}>
                    Organisasi Masa Pendudukan Jepang (1942–1945)
                </h1>

                <p className="text-lg text-center mx-auto max-w-3xl mb-12" style={{ color: '#D9E1F1' }}>
                    Untuk memobilisasi sumber daya dan dukungan rakyat Indonesia demi kepentingan perang, Jepang mendirikan berbagai organisasi yang dibagi menjadi kelompok militer/semi-militer dan politik/sosial.
                </p>

                {/* Grid untuk Kartu Organisasi */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {organisasiData.map((org, index) => (
                        <div
                            key={index}
                            className="p-6 rounded-lg shadow-2xl transition-all duration-300 ease-in-out hover:scale-[1.03] flex flex-col"
                            style={{
                                backgroundColor: '#1E2E4F90', // Space Cadet with opacity
                                border: '1px solid #1E2E4F',
                                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.4)',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.boxShadow = '0 0 20px #8FB3E2, 0 4px 15px rgba(0, 0, 0, 0.6)';
                                e.currentTarget.style.borderColor = '#8FB3E2';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.4)';
                                e.currentTarget.style.borderColor = '#1E2E4F';
                            }}
                        >
                            {/* Gambar Organisasi (Diperbarui untuk Impor) */}
                            <div className="w-full h-32 rounded-md mb-4 flex items-center justify-center overflow-hidden border" style={{ borderColor: '#31487A' }}>
                                {org.image ? (
                                    <img 
                                        src={org.image} 
                                        alt={`Gambar ${org.name}`} 
                                        className="w-full h-full object-cover" // Memastikan gambar mengisi wadah
                                    />
                                ) : (
                                    <span className="text-lg font-semibold text-center p-2" style={{ color: '#8FB3E2' }}>
                                        

[Image of {org.name}]

                                    </span>
                                )}
                            </div>

                            <h2 className="text-2xl font-bold mb-2" style={{ color: '#8FB3E2' }}>
                                {org.name}
                            </h2>
                            <p className="text-sm font-semibold mb-4 border-b pb-2" style={{ color: '#D9E1F1', borderColor: '#31487A' }}>
                                Kategori: {org.type}
                            </p>

                            {/* TABLE DETAIL */}
                            <div className="flex-grow">
                                <table className="min-w-full text-sm rounded-lg overflow-hidden">
                                    <tbody>
                                        {org.details.map((detail, dIndex) => (
                                            <tr key={dIndex} className="border-t" style={{ borderColor: '#31487A' }}>
                                                <td className="py-2 px-1 font-medium w-1/3" style={{ color: '#8FB3E2' }}>
                                                    {detail.title}
                                                </td>
                                                <td className="py-2 px-1 w-2/3" style={{ color: '#D9E1F1' }}>
                                                    {detail.description}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            
                            {/* TAUTAN LIHAT DETAIL */}
                            <div className="mt-4 pt-4 border-t text-right" style={{ borderColor: '#31487A' }}>
                                <a
                                    // LOGIKA BARU: Gunakan detailUrl jika ada, jika tidak, gunakan BASE_URL + fragment
                                    href={org.detailUrl ? org.detailUrl : BASE_URL + `#${org.name.replace(/ /g, '_')}`} 
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-semibold text-sm transition duration-150 hover:underline hover:scale-105 inline-block"
                                    style={{ color: '#8FB3E2' }}
                                >
                                    Lihat Detail →
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default Organisasi;