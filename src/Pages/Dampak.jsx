// Pages/Dampak.jsx
import React from 'react';

const Dampak = () => {
    // PALET WARNA (Konsisten dengan Organisasi dan Timeline):
    const COLORS = {
        background: '#192338', // Oxford Blue
        card: '#1E2E4F90',     // Space Cadet with opacity
        accent: '#8FB3E2',     // Jordy Blue (Judul, Aksen Utama)
        line: '#31487A',       // YInMn Blue (Garis)
        text: '#D9E1F1',       // Lavender (Teks Utama)
        // Warna Khusus untuk Dampak
        positive: '#D9E1F1', // Hijau (Positif)
        negative: '#D9E1F1', // Merah (Negatif)
        hoverGlow: '#8FB3E2', // Glow effect
    };

    const dampakPositif = [
        "Pelatihan Militer: Jepang memberikan pelatihan militer kepada pemuda Indonesia melalui organisasi seperti PETA, Seinendan, dan Heiho, yang menjadi bekal penting dalam perjuangan mempertahankan kemerdekaan di kemudian hari.",
        "Penggunaan Bahasa Indonesia: Bahasa Indonesia diizinkan sebagai bahasa pengantar dalam pendidikan dan pemerintahan, yang mendorong perkembangan persatuan nasional.",
        "Organisasi Politik dan Pemerintahan: Dibentuknya BPUPKI dan PPKI menjadi forum penting bagi tokoh nasional untuk mempersiapkan kemerdekaan dan merumuskan dasar negara seperti Pancasila dan UUD 1945.",
        "Pendidikan: Sistem pendidikan yang sebelumnya berdasarkan kelas sosial dihapuskan, diganti dengan jenjang yang lebih jelas, meskipun dengan kurikulum yang dikontrol.",
        "Pemerataan Stratifikasi Sosial: Jepang menghapus sistem kelas sosial era Belanda dan menempatkan pribumi di atas bangsa Eropa dan Timur Asing dalam beberapa hal.",
        "Perkembangan Industri: Terjadi perkenalan teknologi dan metode produksi yang lebih efisien, serta pelatihan tenaga kerja untuk sektor industri seperti minyak sawit dan tekstil.",
    ];

    const dampakNegatif = [
        "Romusha (Kerja Paksa): Kebijakan kerja paksa secara brutal memaksa rakyat untuk bekerja dalam kondisi yang sangat sulit dan berbahaya, menimbulkan banyak korban jiwa dan trauma.",
        "Kemiskinan dan Kelaparan: Eksploitasi besar-besaran sumber daya alam dan pertanian untuk keperluan perang menyebabkan kemiskinan dan kelaparan yang meluas di kalangan masyarakat Indonesia.",
        "Pemerintahan Otoriter: Pemerintahan militer Jepang sangat otoriter, mengekang kebebasan berpendapat, dan membatasi hak-hak sipil masyarakat.",
        "Kekerasan dan Pelecehan: Banyak perempuan menjadi korban pelecehan seksual dan kekerasan oleh tentara Jepang, meninggalkan trauma mendalam.",
        "Propaganda dan Pengawasan: Jepang menggunakan propaganda untuk mengendalikan rakyat dan menyebarkan intelijen serta polisi khusus untuk mengawasi serta menindak rakyat yang dicurigai anti-Jepang.",
        "Terhambatnya Pendidikan: Meskipun sistem sekolah dibuka, kurikulum dan kontrolnya ketat, dan banyak pemuda terpaksa tidak bersekolah karena dilatih secara militer atau dipaksa bekerja.",
    ];

    // Komponen Kartu Dampak dengan Efek Cahaya dan List
    const DampakCard = ({ title, data, color }) => (
        <div
            className="p-6 rounded-lg shadow-2xl transition-all duration-300 ease-in-out hover:scale-[1.03] flex flex-col h-full"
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
            <h2 className="text-3xl font-bold mb-6 text-center border-b pb-3" style={{ color: color, borderColor: COLORS.line }}>
                {title}
            </h2>
            
            <div className="flex-grow">
                <ul className="list-disc space-y-4 ml-5"> {/* ml-5 untuk indentasi list */}
                    {data.map((item, index) => {
                        // Memisahkan Judul/Poin Utama dan Deskripsi
                        const [point, description] = item.split(': ');
                        
                        return (
                            <li key={index}>
                                <p className="font-semibold inline" style={{ color: color }}>
                                    {point}:
                                </p>
                                <span className="text-base" style={{ color: COLORS.text }}>
                                    {' '}
                                    {description}
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );

    return (
        // BACKGROUND UTAMA: Oxford Blue (#192338)
        <div className="min-h-screen pb-12" style={{ backgroundColor: COLORS.background, color: COLORS.text }}>
            <div className="container mx-auto px-4 py-12">
                <h1 className="text-4xl font-extrabold text-center mb-12 border-b-4 pb-3" style={{ color: COLORS.accent, borderColor: COLORS.line }}>
                    Dampak Pendudukan Jepang di Indonesia (1942–1945)
                </h1>

                <p className="text-lg text-center mx-auto max-w-3xl mb-12" style={{ color: COLORS.text }}>
                    Pendudukan Jepang memberikan efek dualistis pada masyarakat Indonesia, yang mencakup aspek militer dan politik yang bermanfaat bagi kemerdekaan, namun juga penderitaan akibat eksploitasi dan kebijakan represif.
                </p>

                {/* Grid untuk Kartu Dampak */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Kartu Dampak Positif */}
                    <DampakCard 
                        title="Dampak Positif"
                        data={dampakPositif}
                        color={COLORS.positive}
                    />
                    
                    {/* Kartu Dampak Negatif */}
                    <DampakCard 
                        title="Dampak Negatif"
                        data={dampakNegatif}
                        color={COLORS.negative}
                    />
                </div>

            </div>
        </div>
    );
};

export default Dampak;