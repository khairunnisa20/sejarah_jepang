// Pages/Timeline.jsx
import React, { useState } from 'react';

const Timeline = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    // Palet Warna (Diambil dari gambar palet Anda)
    // Darkest: #192338 (Oxford Blue)
    // Dark: #1E2E4F (Space Cadet)
    // Accent/Line: #31487A (YInMn Blue)
    // Light Accent: #8FB3E2 (Jordy Blue)
    // Text/White: #D9E1F1 (Lavender)

    const timelineData = [
        {
            year: '1941',
            title: 'Strategi Perang, Embargo AS, dan Serangan Pearl Harbor',
            description: 'Tahun dimulainya konflik resmi di Pasifik, dipicu oleh kebutuhan Jepang atas sumber daya dan strategi perang berani oleh Laksamana Yamamoto.',
            invasi: [
                '7 Desember 1941: 360 pesawat Jepang menyerang basis Armada Pasifik AS di Pearl Harbor, Hawaii. Amerika Serikat segera menyatakan perang terhadap Jepang (8 Des 1941).',
                '8 Desember 1941: Pemerintah Belanda di pengasingan menyatakan perang terhadap Jepang.',
                '13 Desember 1941: Pasukan Jepang meninggalkan Teluk Cam Ranh menuju Kalimantan, memulai Operasi Selatan.',
                'Pra-Invasi: Terjadi konflik dan penjarahan di Indonesia, menarget properti Tionghoa dan Belanda.'
            ],
            policies: [
                'Jepang membutuhkan minyak bumi, timah, dan alumunium dari Hindia Belanda sebagai bahan baku industri perangnya setelah embargo AS.',
                'Pembentukan ABDACOM (Komando Amerika-Inggris-Belanda-Australia) pada Januari 1942 di bawah komando Jenderal Archibald Wavell.'
            ],
            figures: [
                'Jenderal Hideki Tojo (Perdana Menteri Jepang)',
                'Laksamana Isoroku Yamamoto (Panglima AL Jepang, perancang strategi Pearl Harbor)',
                'Admiral Chuichi Nagumo (Memimpin serangan Pearl Harbor)',
                'Jenderal Archibald Wavell (Komandan ABDACOM)'
            ],
        },
        {
            year: '1942',
            title: 'Invasi, Interniran, dan Awal Administrasi Militer',
            description: 'Kekalahan cepat Sekutu mengakhiri kekuasaan Belanda dan memulai pemerintahan militer Jepang (Gunsei) yang ditandai dengan interniran besar-besaran warga Eropa.',
            invasi: [
                '11 Januari 1942: Jepang masuk ke wilayah Tarakan di Kalimantan, diikuti penguasaan Sulawesi dan Kalimantan.',
                '27 Februari 1942: Kekalahan krusial Sekutu dalam Pertempuran Laut Jawa.',
                '28 Februari - 1 Maret 1942: Pasukan Jepang mendarat di empat tempat di sepanjang pantai utara Jawa.',
                '9 Maret 1942: Komandan Belanda menyerah tanpa syarat di Kalijati, Subang.'
            ],
            policies: [
                'Interniran Belanda: Administrator Belanda dan 100.000 warga sipil Eropa diinternir ke kamp penahanan. 80.000 tentara Sekutu dikirim ke kamp tawanan perang.',
                'Pemerintahan militer (Gunsei) dibentuk. Di Jawa, dipimpin oleh Gunseikan. Pemerintahan resmi dipisahkan dari komando tentara pada Agustus 1942.',
                'Komando Militer: Indonesia dibagi menjadi 3 wilayah (Sumatera - AD 25, Jawa/Madura - AD 16, Kalimantan/Timur - AL 2).',
                'Kerja Sama Elit Lokal: Kelas penguasa Indonesia (pejabat lokal) bekerja sama, memungkinkan Jepang fokus pada pertahanan.',
                'Rakyat mulai dipaksa kerja paksa (Romusha).',
                'Pendudukan Jepang awalnya disambut dengan optimisme oleh masyarakat Indonesia ("Jepang adalah kakak kita").'
            ],
            figures: [
                'Jenderal Hitoshi Imamura (Gunseikan Jawa pertama)',
                'Gubernur Jenderal Alidius Tjarda van Starkenborgh Stachouwer (Menyerah)',
                'Pramoedya Ananta Toer (Menuliskan sentimen optimisme rakyat)'
            ],
        },
        {
            year: '1943',
            title: 'Mobilisasi Militer (PETA, Heiho) dan Puncak Romusha',
            description: 'Jepang semakin terdesak di Pasifik, memicu pengerahan tenaga dan militer Indonesia secara besar-besaran. Pengerahan Romusha mencapai titik awal krisis kemanusiaan.',
            policies: [
                'Jepang mulai intensif melatih militer karena kekalahan di Pasifik (Midway, Laut Karang, Guadalacanal).',
                'Pengerahan Romusha mencapai puncaknya (1943-1944). Diperkirakan 200.000 hingga 500.000 orang Jawa dipaksa bekerja.',
                'Pembentukan PUTERA (Pusat Tenaga Rakyat, Maret 1943) untuk mobilisasi dukungan rakyat.',
                'Pembentukan PETA (Pembela Tanah Air, Oktober 1943) dan Heiho (Pasukan Pembantu), yang kelak menjadi cikal bakal militer Indonesia.',
                'Markas besar Angkatan Darat ke-25 dipindahkan dari Singapura ke Bukittinggi pada April 1943.'
            ],
            figures: [
                'Empat Serangkai (Pemimpin PUTERA): Soekarno, Hatta, Ki Hajar Dewantara, KH. Mas Mansyur.',
                'Gatot Mangkupraja (Pengusul PETA)',
                'Harada Kumakichi (Gunseikan Jawa kedua)'
            ],
        },
        {
            year: '1944',
            title: 'Krisis Sosial dan Budaya, dan Perlawanan Rakyat',
            description: 'Eksploitasi menyebabkan krisis pangan dan penyakit mewabah, sementara kebijakan budaya Jepang memicu perlawanan keras dari ulama dan tokoh daerah.',
            policies: [
                'PUTERA dibubarkan, diganti Jawa Hokokai (Himpunan Kebaktian Jawa).',
                'Penyakit mewabah (angka kematian tinggi di Wonosobo/Purworejo), krisis ekonomi parah, dan inflasi akibat pencetakan uang besar-besaran.',
                'Kebijakan self sufficiency menyebabkan terputusnya hubungan ekonomi antar daerah.',
                'Kebijakan Seikerei (wajib membungkuk ke arah matahari terbit) memicu penentangan keras dari kalangan ulama.',
                'Pemberontakan Singaparna di Tasikmalaya sebagai perlawanan terhadap Seikerei.',
                'Terjadi perlawanan bersenjata PETA di Blitar (Februari 1945) yang dipimpin oleh Supriyadi.'
            ],
            figures: [
                'KH Zainal Mustafa (Pemimpin Perlawanan Singaparna)',
                'Supriyadi (Pemimpin Pemberontakan PETA di Blitar)',
                'Yamamoto Moichiro (Gunseikan Jawa ketiga)'
            ],
        },
        {
            year: '1945',
            title: 'Proklamasi Kemerdekaan dan Kedatangan Sekutu',
            description: 'Kekalahan Jepang di Perang Pasifik dimanfaatkan oleh para pejuang Indonesia untuk memproklamasikan kemerdekaan, disusul kedatangan Sekutu dan NICA.',
            policies: [
                'Pembentukan BPUPKI (29 April 1945) untuk persiapan dasar negara.',
                'BPUPKI diganti PPKI (7 Agustus 1945).',
                '6 & 9 Agustus: Bom atom dijatuhkan di Hiroshima dan Nagasaki.',
                '15 Agustus: Jepang menyerah kepada Sekutu.',
                '16 Agustus: Peristiwa Rengasdengklok (penculikan Soekarno-Hatta oleh pemuda).',
                '17 Agustus: Proklamasi Kemerdekaan Indonesia.',
                '18 Agustus: PPKI membentuk pemerintahan: Soekarno (Presiden) dan Hatta (Wapres). Piagam Jakarta dihilangkan.',
                '22 Agustus: Jepang membubarkan PETA dan Heiho. Pembentukan Badan Keamanan Rakyat (BKR).',
                '15 September: Tentara Sekutu tiba di Jakarta (diboncengi NICA), di bawah tanggung jawab Lord Mountbatten (Komandan Tertinggi Sekutu di Asia Tenggara).'
            ],
            figures: [
                'Soekarno, Hatta (Proklamator)',
                'Dr. Radjiman Wedyodiningrat (ketua BPUPKI)',
                'Tadashi Maeda (membantu penyusunan Proklamasi)',
                'Sutan Syahrir, Chaerul Saleh (Tokoh muda Rengasdengklok)',
                'Lord Mountbatten (Komandan Sekutu SEAC)',
                'Dr Hubertus J van Mook (Pemimpin NICA)'
            ],
        },
    ];

    const initialText = `Latar belakang kedatangan bangsa Jepang ke Indonesia adalah kebutuhan akan sumber daya alam. Sebelum mengobarkan Perang Asia Timur Raya atau Perang Pasifik dan merebut wilayah jajahan bangsa Eropa di Asia Tenggara, Jepang dikenai embargo oleh Amerika Serikat (AS). Embargo tersebut dipicu oleh sikap agresif Jepang terhadap China, yakni menginvansi Manchuria. Salah satu tujuan Jepang menginvansi Manchuria adalah memperoleh sumber daya alam sebanyak-banyaknya, agar industrinya tetap berjalan. Jepang juga bertanggung jawab atas Pembantaian Nanking (1937) dan kekejaman lainnya di China.`;

    const hiddenText = `Peristiwa ini membuat AS menjatuhkan sanksi berupa embargo perdagangan, khususnya dalam ekspor minyak, besi tua, dan barang-barang kebutuhan industri. Di luar dugaan AS, Jepang justru semakin bertekad untuk menyelesaikan masalah ekonomi dengan menggencarkan ekspansinya ke Asia Tenggara dan Pasifik.

Setelah sukses menyerang pangkalan Angkatan Laut AS di Pearl Harbor (7 Desember 1941) yang dipimpin Admiral Chuichi Nagumo (atas strategi Laksamana Isoroku Yamamoto), Jepang menginvasi negara-negara Asia Tenggara. Pada 13 Desember 1941, pasukan invasi Jepang meninggalkan Teluk Cam Ranh menuju Pulau Kalimantan.

Kekayaan Sumber Daya Alam (Minyak bumi, timah, dan alumunium) di Hindia Belanda menjadi faktor utama. Jepang berambisi membangun imperium Asia Timur Raya untuk mengusir bangsa Barat. Oleh karena itu, sumber daya manusia Indonesia juga menjadi target eksploitasi untuk kepentingan perang menghadapi Sekutu.`;


    return (
        // BACKGROUND UTAMA: Oxford Blue (#192338)
        <div className="min-h-screen" style={{ backgroundColor: '#192338', color: '#D9E1F1' }}>
            <div className="container mx-auto px-4 py-12">
                <h1 className="text-4xl font-extrabold text-center mb-12 border-b-4 pb-3" style={{ color: '#8FB3E2', borderColor: '#31487A' }}>
                    Linimasa: Masa Penjajahan Jepang (1941–1945)
                </h1>

                {/* BAGIAN LATAR BELAKANG */}
                <section className="mb-12 p-6 rounded-lg shadow-2xl transition-all duration-300" style={{ backgroundColor: '#1E2E4F90' }}>
                    <h2 className="text-3xl font-bold mb-4" style={{ color: '#D9E1F1' }}>Latar Belakang Kedatangan Jepang</h2>

                    <p className="text-lg mb-4 whitespace-pre-line" style={{ color: '#D9E1F1' }}>
                        {initialText}
                    </p>

                    {isExpanded && (
                        <p className="text-lg mb-4 leading-relaxed whitespace-pre-line border-t pt-4" style={{ color: '#D9E1F1', borderColor: '#31487A' }}>
                            {hiddenText}
                        </p>
                    )}

                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="font-semibold transition duration-150 mt-2 block hover:scale-105"
                        style={{ color: '#8FB3E2', textShadow: isExpanded ? '0 0 8px #8FB3E2' : 'none' }}
                    >
                        {isExpanded ? 'Sembunyikan' : 'Baca Selengkapnya'}
                    </button>
                </section>
                <hr style={{ borderColor: '#31487A' }}/>

                {/* Bagian Administrasi Jepang */}
                <section className="my-12 p-6 rounded-lg shadow-2xl" style={{ backgroundColor: '#1E2E4F90' }}>
                    <h2 className="text-3xl font-bold mb-4" style={{ color: '#D9E1F1' }}>Administrasi Jepang di Indonesia</h2>

                    <p className="text-lg mb-4" style={{ color: '#D9E1F1' }}>
                        Setelah mengalahkan Belanda, Jepang segera menggantikan administrator Eropa dengan pejabat Jepang atau elit Indonesia yang kooperatif. Pembagian wilayah ini didasarkan pada kepentingan strategis dan sumber daya.
                    </p>

                    <h3 className="text-2xl font-semibold mb-3" style={{ color: '#8FB3E2' }}>Pembagian Wilayah Komando (Tiga Wilayah Militer)</h3>
                    <p className="text-lg mb-4" style={{ color: '#D9E1F1' }}>
                        Jepang membagi Hindia Belanda menjadi tiga komando utama yang terpisah:
                        <ul className="list-disc list-inside text-lg ml-8 mt-2 space-y-2" style={{ color: '#D9E1F1' }}>
                            <li>
                                Angkatan Darat ke-25 (Tomigun): Menguasai Sumatera (bersama Malaya). Markas awal di Singapura, kemudian dipindahkan ke Bukittinggi (April 1943). Fokus: Sumber daya alam (minyak).
                            </li>
                            <li>
                                Angkatan Darat ke-16 (Osamu Gun): Menguasai Jawa dan Madura. Pusat: Jakarta. Fokus: Politik dan basis logistik militer.
                            </li>
                            <li>
                                Armada Selatan ke-2 Angkatan Laut (IJN): Menguasai Kalimantan dan Indonesia Timur (Sulawesi, Maluku, Nusa Tenggara). Pusat: Makassar. Wilayah ini direncanakan menjadi koloni sipil permanen di bawah angkatan laut (dipimpin Sōkan).
                            </li>
                        </ul>
                    </p>

                    <h3 className="text-2xl font-semibold mb-3" style={{ color: '#8FB3E2' }}>Struktur Pemerintahan Militer (Gunsei)</h3>
                    <ul className="list-disc list-inside text-lg ml-4 space-y-3" style={{ color: '#D9E1F1' }}>
                        <li>
                            Jawa (Angkatan Darat): Pemerintahan militer (Gunsei) dikepalai oleh Gunseikan (Kepala Staf Angkatan Darat ke-16). Tiga Gunseikan: Imamura Hitoshi, Harada Kumakichi, dan Yamamoto Moichiro.
                        </li>
                        <li>
                            Wilayah Angkatan Laut: Dikelola oleh pegawai sipil IJN yang dipimpin oleh Sōkan (Kepala Administrator Sipil) dan memiliki tiga departemen administrasi di Makassar, Banjarmasin, dan Ambon.
                        </li>
                    </ul>

                    <p className="text-sm mt-4" style={{ color: '#8FB3E2' }}>
                        <a
                            href="https://id.wikipedia.org/wiki/Pendudukan_Jepang_di_Hindia_Belanda#Struktur_Pemerintahan_Jepang"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold transition duration-150 hover:underline"
                            style={{ color: '#8FB3E2' }}
                        >
                            Lihat Detail Struktur Pemerintahan
                        </a>
                    </p>
                </section>
                <hr style={{ borderColor: '#31487A' }}/>

                {/* Linimasa Per Tahun */}
                <h2 className="text-3xl font-bold text-center mb-8" style={{ color: '#D9E1F1' }}>Perkembangan Berdasarkan Tahun</h2>
                <div className="relative border-l-4 ml-4 md:ml-20" style={{ borderColor: '#31487A' }}>
                    {timelineData.map((item, index) => (
                        <div key={index} className="mb-10 flex items-start w-full relative">
                            {/* Circle Penanda */}
                            <div className="absolute left-0 -translate-x-1/2 mt-1 w-6 h-6 rounded-full border-4 shadow-xl" style={{ backgroundColor: '#8FB3E2', borderColor: '#192338' }}></div>

                            {/* Konten Linimasa: Menambahkan efek hover "Menyala" */}
                            <div
                                className="ml-8 p-6 rounded-lg shadow-xl w-full transition-all duration-300 ease-in-out hover:scale-[1.03]"
                                style={{
                                    backgroundColor: '#1E2E4F90', // Space Cadet with opacity
                                    border: '1px solid #1E2E4F',
                                    // Efek Glow (Menyala) saat Hover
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
                                <h3 className="text-2xl font-bold mb-2" style={{ color: '#8FB3E2' }}>
                                    Tahun {item.year}: {item.title}
                                </h3>
                                <p className="mb-4" style={{ color: '#D9E1F1' }}>{item.description}</p>

                                {/* Detail Invasi */}
                                {item.invasi && (
                                    <div className="mt-4 p-4 rounded-md border" style={{ backgroundColor: '#31487A50', borderColor: '#31487A' }}>
                                        <h4 className="font-bold mb-2" style={{ color: '#8FB3E2' }}>Poin-Poin Kunci Invasi:</h4>
                                        <ul className="list-disc list-inside text-sm ml-4 space-y-1" style={{ color: '#D9E1F1' }}>
                                            {item.invasi.map((point, i) => (
                                                <li key={`invasi-${i}`} dangerouslySetInnerHTML={{ __html: point }}></li>
                                            ))}
                                        </ul>
                                        {(item.year === '1942' || item.year === '1941') && (
                                            <p className="mt-3 text-right">
                                                <a
                                                    href="https://id.wikipedia.org/wiki/Pendudukan_Jepang_di_Hindia_Belanda#Invasi"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="font-semibold transition duration-150 text-sm hover:underline"
                                                    style={{ color: '#8FB3E2' }}
                                                >
                                                    Lihat Detail Invasi →
                                                </a>
                                            </p>
                                        )}
                                    </div>
                                )}

                                <h4 className="font-semibold mt-3" style={{ color: '#8FB3E2' }}>Kebijakan Utama:</h4>
                                <ul className="list-disc list-inside text-sm ml-4" style={{ color: '#D9E1F1' }}>
                                    {item.policies.map((policy, pIndex) => (
                                        <li key={pIndex} dangerouslySetInnerHTML={{ __html: policy }}></li>
                                    ))}
                                </ul>

                                <h4 className="font-semibold mt-3" style={{ color: '#8FB3E2' }}>Tokoh Terkait:</h4>
                                <ul className="list-disc list-inside text-sm ml-4" style={{ color: '#D9E1F1' }}>
                                    {item.figures.map((figure, fIndex) => (
                                        <li key={fIndex}>{figure}</li>
                                    ))}
                                </ul>

                                {/* Tautan Eksternal (Menggunakan warna aksen) */}
                                {(item.year === '1943' || item.year === '1944' || item.year === '1945') && (
                                    <p className="mt-4 text-right">
                                        <a
                                            href={
                                                item.year === '1943'
                                                    ? "https://id.wikipedia.org/wiki/Pendudukan_Jepang_di_Hindia_Belanda#Penanganan_terhadap_Rakyat_Indonesia"
                                                    : item.year === '1944'
                                                    ? "https://id.wikipedia.org/wiki/Pendudukan_Jepang_di_Hindia_Belanda#Sosial_Budaya"
                                                    : "https://id.wikipedia.org/wiki/Pendudukan_Jepang_di_Hindia_Belanda#Periode_menjelang_Kemerdekaan_RI"
                                            }
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="font-semibold transition duration-150 text-sm hover:underline"
                                            style={{ color: '#8FB3E2' }}
                                        >
                                            Lihat Detail {item.year === '1943' ? 'Romusha & Mobilisasi' : item.year === '1944' ? 'Krisis & Perlawanan' : 'Menjelang Kemerdekaan'} →
                                        </a>
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default Timeline;