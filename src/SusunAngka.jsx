import { useState } from "react";

const angkaAwal = [8, 2, 10, 4];

export default function SusunAngka() {
  const [urutan, setUrutan] = useState([]);
  const [pilihanTengah, setPilihanTengah] = useState([]);
  const [pesan, setPesan] = useState(
    "Ketuk angka dari yang terkecil sampai terbesar!"
  );

  const selesaiUrut = urutan.length === angkaAwal.length;
  const berhasil = pilihanTengah.length === 2;

  function pilihAngka(angka) {
    const sisa = angkaAwal.filter((nilai) => !urutan.includes(nilai));

    if (angka !== Math.min(...sisa)) {
      setPesan("Coba cari angka paling kecil yang masih tersedia. 🐾");
      return;
    }

    const urutanBaru = [...urutan, angka];
    setUrutan(urutanBaru);

    setPesan(
      urutanBaru.length === angkaAwal.length
        ? "Rapi sekali! Sekarang ketuk dua angka di tengah."
        : "Sip! Lanjutkan dengan angka terkecil berikutnya."
    );
  }

  function pilihTengah(posisi) {
    if (berhasil || pilihanTengah.includes(posisi)) return;

    if (posisi !== 1 && posisi !== 2) {
      setPesan("Angka itu berada di ujung. Cari dua angka di tengah, ya!");
      return;
    }

    const pilihanBaru = [...pilihanTengah, posisi];
    setPilihanTengah(pilihanBaru);

    setPesan(
      pilihanBaru.length === 2
        ? "Hore! Dua nilai tengahnya 4 dan 8. Kamu menemukannya! 🎉"
        : "Betul! Ketuk satu angka tengah lagi."
    );
  }

  function ulangi() {
    setUrutan([]);
    setPilihanTengah([]);
    setPesan("Ketuk angka dari yang terkecil sampai terbesar!");
  }

  return (
    <section className="susun-kapi">
      <style>{`
        .susun-kapi {
          margin: 20px 0;
          padding: 20px;
          border: 2px solid #b8a4df;
          border-radius: 22px;
          background: #fff9e9;
          color: #212b50;
        }

        .susun-kapi .sk-sapaan {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 14px;
        }

        .susun-kapi .sk-maskot {
          width: 68px;
          height: auto;
          flex-shrink: 0;
        }

        .susun-kapi h3 {
          margin: 0 0 5px;
        }

        .susun-kapi .sk-sapaan p {
          margin: 0;
        }

        .susun-kapi .sk-deret {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
          margin: 14px 0;
        }

        .susun-kapi .sk-angka {
          display: grid;
          place-items: center;
          width: 54px;
          min-height: 54px;
          margin: 0;
          padding: 8px;
          border: 2px solid #212b50;
          border-radius: 14px;
          background: #e9ddff;
          color: #212b50;
          font: inherit;
          font-size: 22px;
          font-weight: bold;
          cursor: pointer;
          transition: transform 150ms;
        }

        .susun-kapi button.sk-angka:hover {
          transform: translateY(-4px);
        }

        .susun-kapi button:focus-visible {
          outline: 3px solid #7451a7;
          outline-offset: 3px;
        }

        .susun-kapi .sk-angka:disabled {
          opacity: 0.4;
          cursor: default;
          transform: none;
        }

        .susun-kapi .sk-kotak {
          min-height: 86px;
          padding: 14px;
          border: 2px dashed #b8a4df;
          border-radius: 18px;
          background: white;
        }

        .susun-kapi .sk-masuk {
          background: #d9f7ec;
          animation: sk-muncul 300ms ease-out;
        }

        .susun-kapi .sk-tengah {
          background: #ffe497;
          box-shadow: 0 4px 0 #d5bb74;
        }

        .susun-kapi .sk-pesan {
          padding: 12px;
          border-radius: 12px;
          background: #eee5ff;
        }

        .susun-kapi .sk-hasil {
          text-align: center;
          font-size: 22px;
          font-weight: bold;
          animation: sk-muncul 350ms ease-out;
        }

        .susun-kapi .sk-ulang {
          width: auto;
          min-height: 44px;
          padding: 10px 16px;
          border: 2px solid #212b50;
          border-radius: 12px;
          background: #a1ebd0;
          color: #212b50;
          font: inherit;
          font-weight: bold;
          cursor: pointer;
        }

        @keyframes sk-muncul {
          from { transform: translateY(8px) scale(0.9); opacity: 0; }
          to { transform: translateY(0) scale(1); opacity: 1; }
        }

        @media (prefers-reduced-motion: reduce) {
          .susun-kapi .sk-angka,
          .susun-kapi .sk-hasil {
            animation: none;
            transition: none;
          }
        }
      `}</style>

      <div className="sk-sapaan">
        <img
          className="sk-maskot"
          src="/kapibara.png"
          alt=""
        />
        <div>
          <h3>Susun Angka Bareng Kapi 🐾</h3>
          <p>Yuk, temukan median dengan mengetuk angka!</p>
        </div>
      </div>

      <p><strong>Data awal</strong> · 8, 2, 10, 4</p>

      {!selesaiUrut && (
        <div className="sk-deret" aria-label="Pilihan angka">
          {angkaAwal.map((angka) => (
            <button
              key={angka}
              type="button"
              className="sk-angka"
              disabled={urutan.includes(angka)}
              onClick={() => pilihAngka(angka)}
            >
              {angka}
            </button>
          ))}
        </div>
      )}

      <p><strong>Urutanmu</strong></p>

      <div className="sk-deret sk-kotak">
        {urutan.length === 0 && <span>Angkanya akan masuk ke sini ✨</span>}

        {urutan.map((angka, posisi) => (
          selesaiUrut ? (
            <button
              key={angka}
              type="button"
              className={`sk-angka sk-masuk ${
                pilihanTengah.includes(posisi) ? "sk-tengah" : ""
              }`}
              aria-pressed={pilihanTengah.includes(posisi)}
              aria-label={`Angka ${angka}, posisi ke-${posisi + 1}`}
              onClick={() => pilihTengah(posisi)}
            >
              {angka}
            </button>
          ) : (
            <span key={angka} className="sk-angka sk-masuk">
              {angka}
            </span>
          )
        ))}
      </div>

      <p className="sk-pesan" role="status">{pesan}</p>

      {berhasil && (
        <div className="sk-hasil">
          <p>(4 + 8) ÷ 2 = 6</p>
          <p>Median = 6 ⭐</p>
        </div>
      )}

      <button type="button" className="sk-ulang" onClick={ulangi}>
        ↻ Main lagi
      </button>
    </section>
  );
}