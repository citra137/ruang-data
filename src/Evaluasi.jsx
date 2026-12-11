import { useState } from "react";

const soal = [
  {
    pertanyaan:
      "Selama lima hari, Nisa membaca 6, 8, 10, 12, dan 14 halaman. Berapa rata-rata halaman yang dibaca Nisa per hari?",
    pilihan: ["8 halaman", "9 halaman", "10 halaman", "12 halaman"],
    kunci: 2,
    pembahasan:
      "Jumlah halaman = 50. Banyak hari = 5. Mean = 50 ÷ 5 = 10 halaman per hari.",
  },
  {
    pertanyaan:
      "Dalam empat pertandingan, tim kelas VIII mencetak 9, 3, 11, dan 5 poin. Berapa median poinnya?",
    pilihan: ["5 poin", "7 poin", "8 poin", "9 poin"],
    kunci: 1,
    pembahasan:
      "Data terurut adalah 3, 5, 9, 11. Dua nilai tengahnya 5 dan 9, sehingga median = (5 + 9) ÷ 2 = 7 poin.",
  },
  {
    pertanyaan:
      "Enam siswa mencatat jumlah pensil yang mereka bawa: 2, 4, 2, 3, 4, dan 4. Berapa modusnya?",
    pilihan: ["2 pensil", "3 pensil", "4 pensil", "6 pensil"],
    kunci: 2,
    pembahasan:
      "Angka 4 muncul tiga kali, lebih sering daripada angka lain. Jadi, modusnya 4 pensil.",
  },
  {
    pertanyaan:
      "Rata-rata penjualan roti selama empat hari adalah 15 bungkus per hari. Dalam tiga hari pertama, terjual 12, 14, dan 16 bungkus. Berapa bungkus yang terjual pada hari keempat?",
    pilihan: ["15 bungkus", "16 bungkus", "17 bungkus", "18 bungkus"],
    kunci: 3,
    pembahasan:
      "Total penjualan empat hari = 15 × 4 = 60 bungkus. Total tiga hari pertama = 42 bungkus. Hari keempat terjual 60 − 42 = 18 bungkus.",
  },
  {
    pertanyaan:
      "Jumlah pengunjung perpustakaan selama lima hari adalah 18, 20, 21, 23, dan 83 orang. Pada hari terakhir ada pameran. Ukuran mana yang lebih mewakili jumlah pengunjung pada hari biasa?",
    pilihan: [
      "Mean 33 orang karena merupakan nilai tengah.",
      "Median 21 orang karena nilai 83 tidak menggeser posisi tengah data ini.",
      "Modus 83 orang karena merupakan nilai terbesar.",
      "Mean 33 orang karena hampir semua hari jumlahnya mendekati 33.",
    ],
    kunci: 1,
    pembahasan:
      "Empat dari lima hari memiliki 18–23 pengunjung. Angka 83 saat pameran menaikkan mean menjadi 33. Median 21 lebih mewakili jumlah pengunjung pada hari biasa.",
  },
];

export default function Evaluasi({ onSelesai }) {
  const [jawaban, setJawaban] = useState({});
  const [dikirim, setDikirim] = useState(false);
  const [hadiahDibuka, setHadiahDibuka] = useState(false);

  const jumlahSoal = soal.length;
  const jumlahTerjawab = Object.keys(jawaban).length;
  const jumlahBenar = soal.filter(
    (item, nomor) => jawaban[nomor] === item.kunci
  ).length;
  const nilai = Math.round((jumlahBenar / jumlahSoal) * 100);

  function kirimEvaluasi(event) {
    event.preventDefault();

    if (dikirim || jumlahTerjawab !== jumlahSoal) return;

    setDikirim(true);
    onSelesai?.({ nilai, jumlahBenar, jumlahSoal });
  }

  function suaraHore() {
    const pembaca = window.speechSynthesis;
    if (!pembaca || !window.SpeechSynthesisUtterance) return;

    const suaraKapi = pembaca.getVoices().find(
      (suara) =>
        /^id(?:[-_]|$)/i.test(suara.lang) &&
        /gadis|damayanti|female/i.test(suara.name)
    );

    const ucapan = new window.SpeechSynthesisUtterance("Hore!");
    ucapan.lang = "id-ID";
    ucapan.pitch = 1.85;
    ucapan.rate = 1.08;
    ucapan.volume = 0.8;

    if (suaraKapi) {
      ucapan.voice = suaraKapi;
    }

    pembaca.cancel();
    pembaca.speak(ucapan);
  }

  function bukaHadiah() {
    setHadiahDibuka(true);
    suaraHore();
  }

  function ulangiEvaluasi() {
    window.speechSynthesis?.cancel();
    setJawaban({});
    setDikirim(false);
    setHadiahDibuka(false);
  }

  return (
    <form onSubmit={kirimEvaluasi}>
      <p>Pilih satu jawaban untuk setiap soal.</p>

      <p aria-live="polite">
        <strong>Terjawab {jumlahTerjawab} dari {jumlahSoal} soal</strong>
      </p>

      {soal.map((item, nomor) => (
        <fieldset
          key={item.pertanyaan}
          disabled={dikirim}
          style={{ margin: "0 0 16px", borderRadius: "12px", minWidth: 0 }}
        >
          <legend>
            <strong>Soal {nomor + 1}</strong>
          </legend>

          <p>{item.pertanyaan}</p>

          {item.pilihan.map((pilihan, indeks) => (
            <label
              key={pilihan}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "8px",
                padding: "6px 0",
              }}
            >
              <input
                type="radio"
                name={`evaluasi-${nomor}`}
                checked={jawaban[nomor] === indeks}
                style={{ width: "auto", minHeight: 0, flexShrink: 0 }}
                onChange={() =>
                  setJawaban((sebelumnya) => ({
                    ...sebelumnya,
                    [nomor]: indeks,
                  }))
                }
              />
              {pilihan}
            </label>
          ))}

          {dikirim && (
            <p>
              <strong>
                {jawaban[nomor] === item.kunci ? "Benar. " : "Belum tepat. "}
              </strong>
              {item.pembahasan}
            </p>
          )}
        </fieldset>
      ))}

      {dikirim ? (
        <>
          <section
            style={{
              background: "#eee5ff",
              border: "2px solid #b8a4df",
              borderRadius: "18px",
              padding: "16px",
              marginBottom: "16px",
              textAlign: "center",
            }}
          >
            <h3>Hore! Kamu berhasil sampai akhir! 🎉</h3>
            <p>
              {jumlahBenar === jumlahSoal
                ? "Semua jawabanmu tepat! Kapi kasih tos! 🐾"
                : "Terima kasih sudah mencoba semua soal. Yuk, cek pembahasannya bareng Kapi!"}
            </p>

            {hadiahDibuka ? (
              <>
                <div role="status">
                  <img
                    src="/kapibara.png"
                    alt="Stiker Kapi membawa papan catatan"
                    style={{
                      display: "block",
                      width: "min(140px, 100%)",
                      height: "auto",
                      margin: "0 auto 8px",
                      filter:
                        "drop-shadow(2px 0 0 white) drop-shadow(-2px 0 0 white) drop-shadow(0 2px 0 white) drop-shadow(0 -2px 0 white)",
                    }}
                  />
                  <strong>✨ Stiker Penjelajah Data ✨</strong>
                  <p>Ini stiker dari Kapi karena kamu sudah menuntaskan evaluasi!</p>
                </div>

                <button type="button" onClick={suaraHore}>
                  🔊 Dengar “Hore!” lagi
                </button>
              </>
            ) : (
              <button type="button" onClick={bukaHadiah}>
                🎁 Buka hadiah
              </button>
            )}
          </section>

          <p role="status">
            <strong>
              Nilai kamu {nilai}/100. Benar {jumlahBenar} dari {jumlahSoal} soal.
            </strong>
          </p>

          <button type="button" onClick={ulangiEvaluasi}>
            Ulangi evaluasi
          </button>
        </>
      ) : (
        <button type="submit" disabled={jumlahTerjawab !== jumlahSoal}>
          Kirim evaluasi
        </button>
      )}
    </form>
  );
}