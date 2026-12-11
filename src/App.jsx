import { useState } from "react";
import LatihanLiterasi from "./LatihanLiterasi.jsx";
import Evaluasi from "./Evaluasi.jsx";
import SusunAngka from "./SusunAngka.jsx";
import TantanganKapi from "./TantanganKapi.jsx";

const menu = [
  {
    judul: "Materi Pembelajaran",
    deskripsi: "Pelajari Mean, Median, dan Modus.",
    ikon: "📚",
    halaman: "materi",
  },
  {
    judul: "Latihan Literasi",
    deskripsi: "Asah kemampuan literasi matematis.",
    ikon: "🧠",
    halaman: "latihan",
  },
  {
    judul: "Evaluasi",
    deskripsi: "Uji pemahaman melalui soal-soal.",
    ikon: "✏️",
    halaman: "evaluasi",
  },
  {
    judul: "Hasil Belajar",
    deskripsi: "Lihat nilai evaluasi terakhirmu.",
    ikon: "🏆",
    halaman: "hasil",
  },
];

export default function App() {
  const [kode, setKode] = useState("");
  const [namaSiswa, setNamaSiswa] = useState("");
  const [halaman, setHalaman] = useState("login");
  const [hasilEvaluasi, setHasilEvaluasi] = useState(null);

  function mulaiBelajar() {
    const kodeSiswa = kode.trim();

    if (kodeSiswa === "") {
      alert("Silakan masukkan kode siswa terlebih dahulu!");
      return;
    }

    setNamaSiswa(kodeSiswa);
    setHalaman("dashboard");
  }

  function kembaliKeDashboard() {
    setHalaman("dashboard");
  }

  if (halaman === "login") {
    return (
      <main className="login-card">
        <p>Statistika · Kelas VIII</p>
        <h1>Ruang Data</h1>
        <h2>Halo, penjelajah data! 🐾</h2>

        <img
          className="maskot"
          src="/kapibara.png"
          alt="Maskot kapibara"
        />

        <label htmlFor="kode-siswa">Kode siswa</label>
        <input
          id="kode-siswa"
          type="text"
          value={kode}
          onChange={(event) => setKode(event.target.value)}
          placeholder="Masukkan kode"
        />

        <button type="button" onClick={mulaiBelajar}>
          Mulai belajar
        </button>
      </main>
    );
  }

  if (halaman === "dashboard") {
    return (
      <main className="dashboard">
        <p>Statistika · Kelas VIII</p>
        <h1>Ruang Data 🐾</h1>
        <h2>Selamat datang, {namaSiswa}!</h2>

        <section
          className="sambutan"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <img
            src="/kapibara-belajar.gif"
            alt=""
            style={{
              width: "clamp(56px, 18vw, 100px)",
              height: "auto",
              flexShrink: 0,
            }}
          />

          <div
            style={{
              flex: 1,
              minWidth: 0,
              position: "relative",
              padding: "12px 28px 12px 14px",
              border: "2px solid #b8a4df",
              borderRadius: "16px",
              backgroundColor: "#eee5ff",
              color: "#212b50",
              textAlign: "left",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "6px",
                right: "8px",
                color: "#a36a00",
              }}
            >
              ✦
            </span>
            <strong>Halo, aku Kapi!</strong>
            <p style={{ margin: "4px 0 0" }}>
              Mau mulai dari materi atau coba latihan?
            </p>
          </div>
        </section>

        <h3 className="judul-menu">Menu Pembelajaran</h3>

        <div className="menu-grid">
          {menu.map((item) => (
            <button
              type="button"
              className="menu-card"
              key={item.halaman}
              onClick={() => setHalaman(item.halaman)}
            >
              <span className="menu-ikon">{item.ikon}</span>
              <strong>{item.judul}</strong>
              <span>{item.deskripsi}</span>
            </button>
          ))}
        </div>
      </main>
    );
  }

  if (halaman === "materi") {
    return (
      <main className="dashboard">
        <p>Statistika · Kelas VIII</p>
        <h1>📚 Materi Pembelajaran</h1>
        <h2>Yuk, belajar bersama!</h2>

        <div className="maskot-belajar">
          <img
            src="/kapibara-belajar.gif"
            alt="Kapibara sedang belajar matematika"
          />
          <div className="balon-belajar">
            Hai! Yuk belajar statistika bersamaku! 🐾
          </div>
        </div>

        <section className="sambutan">
          <h3>Ukuran Pemusatan Data</h3>
          <p>
            Ukuran pemusatan data merupakan ukuran yang digunakan untuk
            mengetahui pusat atau kecenderungan suatu kumpulan data.
          </p>
          <p>
            Ada tiga materi yang akan kita pelajari, yaitu Mean, Median, dan
            Modus.
          </p>
        </section>

        <section className="materi-card mean-card">
          <h3>1. Mean (Rata-rata)</h3>
          <p>
            Mean adalah nilai rata-rata dari sekumpulan data. Cara
            menghitungnya adalah dengan menjumlahkan seluruh data, kemudian
            membaginya dengan banyaknya data.
          </p>

          <div className="contoh">
            <strong>Contoh soal:</strong>
            <p>
              Diketahui data: 4, 6, 6, 8, 11. Berapakah nilai rata-ratanya?
            </p>
            <p>Langkah penyelesaian:</p>
            <ol>
              <li>Jumlahkan seluruh data: 4 + 6 + 6 + 8 + 11 = 35.</li>
              <li>Hitung banyak data, yaitu 5.</li>
              <li>Bagi jumlah data dengan banyak data: 35 ÷ 5 = 7.</li>
            </ol>
            <strong>Jawaban: Mean = 7.</strong>
          </div>
        </section>

        <PermainanMeanKapi />

        <section className="materi-card median-card">
          <h3>2. Median (Nilai Tengah)</h3>
          <p>
            Median adalah nilai tengah dari sekumpulan data yang telah
            diurutkan dari yang terkecil hingga terbesar.
          </p>

          <div className="contoh">
            <strong>Contoh soal:</strong>
            <p>Diketahui data: 4, 6, 6, 8, 11. Berapakah mediannya?</p>
            <p>Langkah penyelesaian:</p>
            <ol>
              <li>Urutkan data dari terkecil ke terbesar.</li>
              <li>Tentukan nilai yang berada tepat di tengah.</li>
              <li>Nilai tengahnya adalah 6.</li>
            </ol>
            <strong>Jawaban: Median = 6.</strong>
          </div>

          <p>
            Jika banyak data genap, median diperoleh dengan menghitung
            rata-rata dari dua nilai yang berada di tengah.
          </p>
        </section>

        <SusunAngka />

        <TantanganKapi />

        <section className="materi-card modus-card">
          <h3>3. Modus (Nilai yang Sering Muncul)</h3>
          <p>
            Modus adalah nilai yang paling sering muncul atau memiliki
            frekuensi kemunculan terbanyak dalam suatu data.
          </p>

          <div className="contoh">
            <strong>Contoh soal:</strong>
            <p>Diketahui data: 4, 6, 6, 8, 11. Berapakah modusnya?</p>
            <p>Langkah penyelesaian:</p>
            <ol>
              <li>Perhatikan seluruh nilai dalam data.</li>
              <li>Hitung frekuensi setiap nilai.</li>
              <li>Angka 6 muncul sebanyak 2 kali.</li>
            </ol>
            <strong>Jawaban: Modus = 6.</strong>
          </div>
        </section>

        <PermainanModusKapi />

        <section className="sambutan">
          <h3>Kesimpulan</h3>
          <p>Dari data 4, 6, 6, 8, 11 diperoleh:</p>
          <ul>
            <li>Mean = 7</li>
            <li>Median = 6</li>
            <li>Modus = 6</li>
          </ul>
          <p>
            Ketiganya merupakan ukuran pemusatan data, tetapi memiliki cara
            perhitungan dan makna yang berbeda.
          </p>
        </section>

        <button type="button" onClick={kembaliKeDashboard}>
          ← Kembali ke Dashboard
        </button>
      </main>
    );
  }

  const halamanAktif = menu.find((item) => item.halaman === halaman);

  return (
    <main className="dashboard">
      <p>Statistika · Kelas VIII</p>
      <h1>
        {halamanAktif.ikon} {halamanAktif.judul}
      </h1>
      <h2>Halo, {namaSiswa}!</h2>

      <section className="sambutan">
        {halaman !== "hasil" && <p>{halamanAktif.deskripsi}</p>}

        {halaman === "latihan" && <LatihanLiterasi />}

        {halaman === "evaluasi" && (
          <Evaluasi onSelesai={setHasilEvaluasi} />
        )}

        {halaman === "hasil" && (
          hasilEvaluasi ? (
            <div
              style={{
                background: "#eee5ff",
                border: "2px solid #b8a4df",
                borderRadius: "18px",
                padding: "20px",
                textAlign: "center",
              }}
            >
              <h3>Hasil evaluasi terakhir 🎉</h3>

              <img
                src="/kapibara.png"
                alt="Kapi menemani melihat hasil evaluasi"
                style={{
                  display: "block",
                  width: "min(120px, 100%)",
                  height: "auto",
                  margin: "0 auto",
                }}
              />

              <p
                style={{
                  fontSize: "32px",
                  fontWeight: "bold",
                  margin: "12px 0",
                }}
              >
                {hasilEvaluasi.nilai}/100
              </p>

              <p>
                Benar {hasilEvaluasi.jumlahBenar} dari{" "}
                {hasilEvaluasi.jumlahSoal} soal.
              </p>

              <p>Terima kasih sudah menuntaskan evaluasi! 🐾</p>

              <button
                type="button"
                onClick={() => setHalaman("evaluasi")}
              >
                Kerjakan evaluasi lagi
              </button>
            </div>
          ) : (
            <div style={{ textAlign: "center" }}>
              <h3>Yuk, kerjakan evaluasi dulu! 🐾</h3>
              <p>
                Nilaimu akan muncul di sini setelah kamu menekan
                Kirim evaluasi.
              </p>
              <button
                type="button"
                onClick={() => setHalaman("evaluasi")}
              >
                Mulai evaluasi
              </button>
            </div>
          )
        )}
      </section>

      <button type="button" onClick={kembaliKeDashboard}>
        ← Kembali ke Dashboard
      </button>
    </main>
  );
}

// TAMBAHAN BARU: tampilan khusus permainan Mean dan Modus.
function BingkaiPermainanKapi({ judul, children }) {
  return (
    <section className="kapi-game-tambahan" aria-label={judul}>
      <style>{`
        .kapi-game-tambahan {
          box-sizing: border-box;
          margin: 20px 0;
          padding: clamp(16px, 4vw, 24px);
          background: #fff9e9;
          border: 2px solid #bba1ed;
          border-radius: 24px;
          color: #212b50;
          text-align: left;
        }

        .kapi-game-tambahan .kgt-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .kapi-game-tambahan .kgt-header img {
          width: 64px;
          height: auto;
          flex-shrink: 0;
        }

        .kapi-game-tambahan .kgt-header h3 {
          margin: 0;
        }

        .kapi-game-tambahan .kgt-pilihan {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin: 16px 0;
        }

        .kapi-game-tambahan button {
          box-sizing: border-box;
          width: auto;
          max-width: 100%;
          min-height: 48px;
          margin: 0;
          padding: 12px 16px;
          border: 2px solid #30365d;
          border-radius: 16px;
          background: #e9ddff;
          color: #212b50;
          font: inherit;
          font-weight: bold;
          cursor: pointer;
          touch-action: manipulation;
        }

        .kapi-game-tambahan button:focus-visible {
          outline: 3px solid #7050af;
          outline-offset: 4px;
        }

        .kapi-game-tambahan button:active:not(:disabled) {
          transform: scale(0.96);
        }

        .kapi-game-tambahan button:disabled {
          cursor: default;
          opacity: 0.65;
        }

        .kapi-game-tambahan .kgt-keranjang {
          flex: 1 1 100px;
          min-width: 0;
          text-align: center;
          background: #fff0d2;
        }

        .kapi-game-tambahan .kgt-jeruk {
          display: block;
          min-height: 42px;
          margin: 8px 0;
          font-size: 24px;
          overflow-wrap: anywhere;
        }

        .kapi-game-tambahan .kgt-info {
          margin: 16px 0;
          padding: 14px;
          border-radius: 16px;
          background: #eee5ff;
          line-height: 1.6;
        }

        .kapi-game-tambahan .kgt-info p {
          margin: 8px 0;
        }

        .kapi-game-tambahan .kgt-reset {
          background: #9ce8d1;
        }

        .kapi-game-tambahan .kgt-data {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          padding: 16px;
          border: 2px dashed #bba1ed;
          border-radius: 18px;
          background: white;
        }

        .kapi-game-tambahan .kgt-stiker {
          display: inline-block;
          font-size: 32px;
          line-height: 1.5;
        }

        .kapi-game-tambahan .kgt-pesta {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
          margin: 12px 0;
          font-size: 34px;
        }

        .kapi-game-tambahan .kgt-pesta span {
          display: inline-block;
          animation: kgt-lompat 650ms ease-in-out 3;
        }

        .kapi-game-tambahan .kgt-pesta span:nth-child(2) {
          animation-delay: 100ms;
        }

        .kapi-game-tambahan .kgt-pesta span:nth-child(3) {
          animation-delay: 200ms;
        }

        .kapi-game-tambahan .kgt-pesta span:nth-child(4) {
          animation-delay: 300ms;
        }

        .kapi-game-tambahan .kgt-menang {
          animation: kgt-lompat 650ms ease-in-out 3;
        }

        @keyframes kgt-lompat {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-10px) rotate(8deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          .kapi-game-tambahan .kgt-pesta span,
          .kapi-game-tambahan .kgt-menang {
            animation: none;
          }
        }
      `}</style>

      <div className="kgt-header">
        <img src="/kapibara.png" alt="" />
        <h3>{judul}</h3>
      </div>

      {children}
    </section>
  );
}

function PestaKapiTambahan() {
  return (
    <div className="kgt-pesta" aria-hidden="true">
      <span>🎊</span>
      <span>🎉</span>
      <span>🪅</span>
      <span>🎀</span>
    </div>
  );
}

// TAMBAHAN BARU: permainan Mean.
function PermainanMeanKapi() {
  const [keranjang, setKeranjang] = useState([0, 0, 0]);

  const jumlahJeruk = 12;
  const terbagikan = keranjang.reduce((total, isi) => total + isi, 0);
  const sisa = jumlahJeruk - terbagikan;
  const selesai = sisa === 0;
  const benar = selesai && keranjang.every((isi) => isi === 4);

  function tambahJeruk(indeks) {
    setKeranjang((sebelumnya) => {
      const total = sebelumnya.reduce((jumlah, isi) => jumlah + isi, 0);

      if (total >= jumlahJeruk) return sebelumnya;

      return sebelumnya.map((isi, nomor) =>
        nomor === indeks ? isi + 1 : isi
      );
    });
  }

  return (
    <BingkaiPermainanKapi judul="Bagi Bekal Bareng Kapi 🍊">
      <p>
        Kapi membawa <strong>12 jeruk</strong> untuk dibagikan secara
        merata ke <strong>3 keranjang</strong>.
      </p>
      <p>
        Ketuk keranjang untuk memasukkan satu jeruk. Usahakan semua
        keranjang mendapatkan jumlah yang sama!
      </p>

      <p role="status">
        <strong>Sisa jeruk: {sisa} 🍊</strong>
      </p>

      <div className="kgt-pilihan">
        {keranjang.map((isi, indeks) => (
          <button
            className="kgt-keranjang"
            type="button"
            key={indeks}
            disabled={selesai}
            onClick={() => tambahJeruk(indeks)}
            aria-label={`Tambah satu jeruk ke keranjang ${indeks + 1}, sekarang berisi ${isi} jeruk`}
          >
            <span>🧺 Keranjang {indeks + 1}</span>
            <span className="kgt-jeruk" aria-hidden="true">
              {isi > 0 ? "🍊".repeat(isi) : "＋"}
            </span>
            <strong>{isi} jeruk</strong>
          </button>
        ))}
      </div>

      <div className="kgt-info" role="status">
        {benar ? (
          <>
            <PestaKapiTambahan />
            <strong>Hore! Bekalnya sudah terbagi rata! 🐾</strong>
            <p>
              Setiap keranjang mendapat 4 jeruk.
              Mean = 12 ÷ 3 = <strong>4 jeruk per keranjang</strong>.
            </p>
            <p>
              Mean menggambarkan banyaknya jeruk di setiap keranjang
              jika seluruh jeruk dibagikan secara merata.
            </p>
          </>
        ) : selesai ? (
          <>
            <strong>Semua jeruk sudah dibagikan, tetapi belum merata 🌷</strong>
            <p>
              Coba lagi, ya! Bagikan satu jeruk ke setiap keranjang
              secara bergantian sampai habis.
            </p>
          </>
        ) : (
          <span>Yuk, bantu Kapi membagi bekalnya! 🍊</span>
        )}
      </div>

      <button
        className="kgt-reset"
        type="button"
        onClick={() => setKeranjang([0, 0, 0])}
      >
        ↻ Mulai lagi
      </button>
    </BingkaiPermainanKapi>
  );
}

// TAMBAHAN BARU: permainan Modus.
function PermainanModusKapi() {
  const [pilihan, setPilihan] = useState(null);

  const dataStiker = ["🎀", "⭐", "🌸", "🎀", "⭐", "🎀", "🌸", "🎀"];
  const jenisStiker = [
    { ikon: "🎀", nama: "Pita" },
    { ikon: "⭐", nama: "Bintang" },
    { ikon: "🌸", nama: "Bunga" },
  ];
  const benar = pilihan === "🎀";

  return (
    <BingkaiPermainanKapi judul="Cari Stiker Terfavorit 🎀">
      <p>
        Ini data pilihan stiker dari <strong>8 siswa</strong>.
        Setiap gambar mewakili pilihan satu siswa.
      </p>
      <p>
        Perhatikan gambarnya, lalu ketuk jenis stiker yang
        <strong> paling sering muncul</strong>!
      </p>

      <div
        className="kgt-data"
        role="img"
        aria-label="Pilihan delapan siswa: pita, bintang, bunga, pita, bintang, pita, bunga, pita"
      >
        {dataStiker.map((stiker, indeks) => (
          <span
            key={indeks}
            aria-hidden="true"
            className={
              benar && stiker === "🎀"
                ? "kgt-stiker kgt-menang"
                : "kgt-stiker"
            }
          >
            {stiker}
          </span>
        ))}
      </div>

      <div className="kgt-pilihan">
        {jenisStiker.map((stiker) => (
          <button
            key={stiker.nama}
            type="button"
            disabled={benar}
            onClick={() => setPilihan(stiker.ikon)}
          >
            <span aria-hidden="true">{stiker.ikon} </span>
            {stiker.nama}
          </button>
        ))}
      </div>

      <div className="kgt-info" role="status">
        {benar ? (
          <>
            <PestaKapiTambahan />
            <strong>Hore! Kamu menemukan modusnya! 🐾</strong>
            <p>
              Pita muncul <strong>4 kali</strong>, bintang 2 kali,
              dan bunga 2 kali.
            </p>
            <p>
              Jadi, modus pilihan stiker adalah <strong>pita 🎀</strong>,
              karena memiliki frekuensi paling tinggi.
            </p>
          </>
        ) : pilihan !== null ? (
          <>
            <strong>Belum tepat, coba hitung lagi, ya 🌷</strong>
            <p>
              Hitung jumlah pita, bintang, dan bunga.
              Pilih jenis yang paling banyak muncul.
            </p>
          </>
        ) : (
          <span>Stiker mana yang paling banyak dipilih? Yuk, ketuk! ✨</span>
        )}
      </div>

      <button
        className="kgt-reset"
        type="button"
        onClick={() => setPilihan(null)}
      >
        ↻ Main lagi
      </button>
    </BingkaiPermainanKapi>
  );
}