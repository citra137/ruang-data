import { useState } from "react";

const tantangan = [
  {
    judul: "Mean · Bekal buah 🍊",
    cerita:
      "Selama tiga hari, Kapi membawa 4, 6, dan 8 buah jeruk. Berapa rata-rata jeruk yang dibawa Kapi per hari?",
    pilihan: ["5 jeruk", "6 jeruk", "8 jeruk"],
    benar: 1,
    petunjuk: "Jumlahkan semua jeruk, lalu bagi dengan banyak hari.",
    pembahasan: "(4 + 6 + 8) ÷ 3 = 18 ÷ 3 = 6 jeruk per hari.",
  },
  {
    judul: "Median · Waktu membaca 📖",
    cerita:
      "Waktu membaca empat siswa adalah 12, 6, 10, dan 8 menit. Berapa median waktu membacanya?",
    pilihan: ["8 menit", "9 menit", "10 menit"],
    benar: 1,
    petunjuk:
      "Urutkan waktunya. Karena ada empat data, rata-ratakan dua nilai tengah.",
    pembahasan:
      "Data terurut: 6, 8, 10, 12. Median = (8 + 10) ÷ 2 = 9 menit.",
  },
  {
    judul: "Modus · Koleksi stiker 🎀",
    cerita:
      "Jumlah stiker enam siswa adalah 3, 5, 3, 4, 3, dan 5. Berapa modus jumlah stikernya?",
    pilihan: ["3 stiker", "4 stiker", "5 stiker"],
    benar: 0,
    petunjuk: "Cari jumlah stiker yang paling sering muncul dalam data.",
    pembahasan:
      "Angka 3 muncul tiga kali, angka 5 dua kali, dan angka 4 sekali. Modusnya 3 stiker.",
  },
];

export default function TantanganKapi() {
  const [jawaban, setJawaban] = useState({});
  const [percobaan, setPercobaan] = useState({});

  const selesai = tantangan.filter(
    (soal, nomor) => jawaban[nomor] === soal.benar
  ).length;

  function pilihJawaban(nomor, pilihan) {
    const soal = tantangan[nomor];

    if (jawaban[nomor] === soal.benar) return;

    setJawaban((sebelumnya) => ({
      ...sebelumnya,
      [nomor]: pilihan,
    }));

    setPercobaan((sebelumnya) => ({
      ...sebelumnya,
      [nomor]: (sebelumnya[nomor] ?? 0) + 1,
    }));
  }

  function mainLagi() {
    setJawaban({});
    setPercobaan({});
  }

  return (
    <section className="tantangan-kapi">
      <style>{`
        .tantangan-kapi {
          margin: 20px 0;
          padding: 20px;
          border: 2px solid #b8a4df;
          border-radius: 22px;
          background: #fff9e9;
          color: #212b50;
        }

        .tantangan-kapi .tk-sapaan {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .tantangan-kapi .tk-maskot {
          width: 64px;
          height: auto;
          flex-shrink: 0;
        }

        .tantangan-kapi .tk-sapaan h3 {
          margin: 0;
        }

        .tantangan-kapi .tk-soal {
          margin-top: 16px;
          padding: 16px;
          border: 2px solid #d6c9ef;
          border-radius: 18px;
          background: white;
          min-width: 0;
        }

        .tantangan-kapi .tk-pilihan {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin: 12px 0;
        }

        .tantangan-kapi .tk-pilihan button,
        .tantangan-kapi .tk-ulang {
          width: auto;
          min-height: 44px;
          margin: 0;
          padding: 10px 14px;
          border: 2px solid #212b50;
          border-radius: 12px;
          background: #eee5ff;
          color: #212b50;
          font: inherit;
          font-weight: bold;
          cursor: pointer;
        }

        .tantangan-kapi button:focus-visible,
        .tantangan-kapi summary:focus-visible {
          outline: 3px solid #7451a7;
          outline-offset: 3px;
        }

        .tantangan-kapi button:disabled {
          opacity: 1;
          cursor: default;
        }

        .tantangan-kapi .tk-pilihan .tk-benar {
          background: #a1ebd0;
        }

        .tantangan-kapi .tk-pilihan .tk-coba {
          background: #fff0ba;
        }

        .tantangan-kapi summary {
          cursor: pointer;
          padding: 8px 0;
        }

        .tantangan-kapi .tk-umpan {
          margin-top: 12px;
          padding: 12px;
          border-radius: 12px;
          background: #eef8f2;
        }

        .tantangan-kapi .tk-pesta {
          display: flex;
          justify-content: center;
          gap: 10px;
          flex-wrap: wrap;
          margin: 10px 0;
          font-size: 32px;
        }

        .tantangan-kapi .tk-pesta span {
          display: inline-block;
          animation: tk-lompat 600ms ease-in-out 3;
        }

        .tantangan-kapi .tk-pesta span:nth-child(2) {
          animation-delay: 100ms;
        }

        .tantangan-kapi .tk-pesta span:nth-child(3) {
          animation-delay: 200ms;
        }

        .tantangan-kapi .tk-pesta span:nth-child(4) {
          animation-delay: 300ms;
        }

        .tantangan-kapi .tk-ulang {
          margin-top: 16px;
          background: #a1ebd0;
        }

        @keyframes tk-lompat {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-10px) rotate(12deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          .tantangan-kapi .tk-pesta span {
            animation: none;
          }
        }
      `}</style>

      <div className="tk-sapaan">
        <img className="tk-maskot" src="/kapibara.png" alt="" />
        <h3>Tiga Tantangan Kapi 🐾</h3>
      </div>

      <p>Ketuk jawabanmu. Kalau belum tepat, kamu bisa mencoba lagi!</p>
      <p>
        <strong>Selesai {selesai} dari 3 tantangan ⭐</strong>
      </p>

      {tantangan.map((soal, nomor) => {
        const sudahMenjawab = jawaban[nomor] !== undefined;
        const benar = jawaban[nomor] === soal.benar;

        return (
          <section className="tk-soal" key={soal.judul}>
            <h4>{soal.judul}</h4>
            <p>{soal.cerita}</p>

            <div
              className="tk-pilihan"
              role="group"
              aria-label={`Pilihan jawaban ${soal.judul}`}
            >
              {soal.pilihan.map((pilihan, indeks) => (
                <button
                  type="button"
                  key={pilihan}
                  disabled={benar}
                  aria-pressed={jawaban[nomor] === indeks}
                  className={
                    jawaban[nomor] === indeks
                      ? benar
                        ? "tk-benar"
                        : "tk-coba"
                      : ""
                  }
                  onClick={() => pilihJawaban(nomor, indeks)}
                >
                  {pilihan}
                </button>
              ))}
            </div>

            <details>
              <summary>🐾 Minta petunjuk ke Kapi</summary>
              <p>{soal.petunjuk}</p>
            </details>

            {sudahMenjawab && (
              <div
                className="tk-umpan"
                role="status"
                key={percobaan[nomor]}
              >
                {benar ? (
                  <>
                    <div className="tk-pesta" aria-hidden="true">
                      <span>🎊</span>
                      <span>🎉</span>
                      <span>🪅</span>
                      <span>🎀</span>
                    </div>
                    <strong>Hore, jawabanmu tepat! Tos dari Kapi! 🐾</strong>
                    <p>{soal.pembahasan}</p>
                  </>
                ) : (
                  <p>
                    Belum tepat. Coba baca datanya lagi atau buka petunjuk
                    dari Kapi. Kamu boleh pilih jawaban lain!
                  </p>
                )}
              </div>
            )}
          </section>
        );
      })}

      {selesai === tantangan.length && (
        <p role="status">
          <strong>
            🎉 Ketiga tantangan selesai! Terima kasih sudah belajar bareng Kapi!
          </strong>
        </p>
      )}

      <button type="button" className="tk-ulang" onClick={mainLagi}>
        ↻ Ulangi tiga tantangan
      </button>
    </section>
  );
}