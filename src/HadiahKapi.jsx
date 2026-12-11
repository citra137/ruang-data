import { useEffect, useRef, useState } from "react";

export default function HadiahKapi() {
  const [tahap, setTahap] = useState("siap");
  const [suara, setSuara] = useState(true);
  const audioRef = useRef(null);
  const timerRef = useRef([]);
  const ucapanRef = useRef(null);

  useEffect(() => {
    return () => {
      timerRef.current.forEach(clearTimeout);
      if (audioRef.current) {
        audioRef.current.close().catch(() => {});
      }
      if (ucapanRef.current && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function nanti(fn, waktu) {
    timerRef.current.push(setTimeout(fn, waktu));
  }

  function nada(ctx, frekuensi, mulai, durasi, volume = 0.13) {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = "triangle";
    oscillator.frequency.value = frekuensi;

    gain.gain.setValueAtTime(0, mulai);
    gain.gain.linearRampToValueAtTime(volume, mulai + 0.02);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      mulai + durasi
    );

    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(mulai);
    oscillator.stop(mulai + durasi);
  }

  function tepukTangan(ctx, mulai) {
    // Beberapa tepukan singkat untuk efek tepuk tangan meriah.
    for (let i = 0; i < 22; i++) {
      const panjang = Math.floor(ctx.sampleRate * 0.09);
      const buffer = ctx.createBuffer(1, panjang, ctx.sampleRate);
      const data = buffer.getChannelData(0);

      for (let j = 0; j < panjang; j++) {
        data[j] = (Math.random() * 2 - 1) *
          Math.pow(1 - j / panjang, 3);
      }

      const sumber = ctx.createBufferSource();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      sumber.buffer = buffer;
      filter.type = "highpass";
      filter.frequency.value = 900;
      gain.gain.value = 0.2;

      sumber.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      sumber.start(mulai + i * 0.12 + Math.random() * 0.035);
    }
  }

  async function bukaHadiah() {
    if (tahap !== "siap") return;
    setTahap("membuka");

    if (suara) {
      try {
        const AudioContext =
          window.AudioContext || window.webkitAudioContext;

        if (AudioContext) {
          const ctx = new AudioContext();
          audioRef.current = ctx;
          await ctx.resume();

          if (ctx.state === "running") {
            const sekarang = ctx.currentTime;

            // Jeng... jeng... jeng!
            [262, 330, 392].forEach((f, i) => {
              nada(ctx, f, sekarang + i * 0.45, 0.36);
              nada(ctx, f / 2, sekarang + i * 0.45, 0.36, 0.08);
            });

            // Melodi hadiah terbuka.
            [523, 659, 784, 1047].forEach((f, i) => {
              nada(ctx, f, sekarang + 1.5 + i * 0.14, 0.45);
            });

            tepukTangan(ctx, sekarang + 1.65);
          }
        }
      } catch {
        // Animasi tetap berjalan bila audio tidak tersedia.
      }
    }

    nanti(() => {
      setTahap("meriah");

      if (suara && "speechSynthesis" in window) {
        const ucapan = new SpeechSynthesisUtterance(
          "Yeay! Hebat! Kamu sudah menyelesaikan evaluasi!"
        );
        const daftarSuara = window.speechSynthesis.getVoices();

// Mengutamakan suara perempuan bahasa Indonesia jika tersedia.
const suaraImut =
  daftarSuara.find(
    (voice) =>
      /^id[-_]ID$/i.test(voice.lang) &&
      /gadis|female|perempuan|andika/i.test(voice.name)
  ) ||
  daftarSuara.find(
    (voice) =>
      /^id/i.test(voice.lang) &&
      /google/i.test(voice.name)
  ) ||
  daftarSuara.find((voice) => /^id/i.test(voice.lang));

if (suaraImut) {
  ucapan.voice = suaraImut;
}

ucapan.lang = "id-ID";
ucapan.pitch = 1.9;
ucapan.rate = 1.12;
ucapan.volume = 0.8;
        ucapanRef.current = ucapan;
        window.speechSynthesis.speak(ucapan);
      }
    }, 1500);

    nanti(() => setTahap("selesai"), 6000);
  }

  function ulangi() {
    timerRef.current.forEach(clearTimeout);
    timerRef.current = [];

    if (audioRef.current) {
      audioRef.current.close().catch(() => {});
      audioRef.current = null;
    }

    if (ucapanRef.current && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      ucapanRef.current = null;
    }

    setTahap("siap");
  }

  const terbuka = tahap === "meriah" || tahap === "selesai";

  return (
    <section className="hadiah-kapi">
      <style>{`
        .hadiah-kapi {
          position: relative;
          overflow: hidden;
          isolation: isolate;
          margin: 24px 0;
          padding: 28px 18px;
          border: 2px solid #c4a5ec;
          border-radius: 24px;
          background: linear-gradient(145deg, #f1e8ff, #fff6df);
          color: #23345d;
          text-align: center;
          font-family: inherit;
        }

        .hadiah-kapi * { box-sizing: border-box; }

        .hadiah-kapi h3 {
          position: relative;
          margin: 14px 0;
          font-size: 22px;
        }

        .hadiah-kapi p {
          position: relative;
          line-height: 1.6;
        }

        .hadiah-kapi button {
          position: relative;
          padding: 12px 20px;
          border: 2px solid #26395f;
          border-radius: 15px;
          background: #a2e8d2;
          color: #23345d;
          font: inherit;
          font-weight: bold;
          cursor: pointer;
        }

        .hadiah-kapi button:hover:not(:disabled) {
          background: #c1f2e3;
        }

        .hadiah-kapi button:focus-visible {
          outline: 3px solid #8555c7;
          outline-offset: 4px;
        }

        .hadiah-kapi button:disabled {
          cursor: default;
          opacity: .75;
        }

        .hadiah-kapi .pengaturan-suara {
          font-size: 13px;
          padding: 7px 12px;
          background: #fff9;
        }

        .hadiah-kapi .kotak-hadiah {
          display: block;
          font-size: 95px;
          margin: 24px auto 12px;
          line-height: 1.3;
          filter: drop-shadow(0 9px 5px #59417a20);
        }

        .hadiah-kapi .bergoyang {
          animation: kapi-goyang .25s infinite alternate;
        }

        .hadiah-kapi .panggung {
          position: relative;
          width: 220px;
          margin: 0 auto;
        }

        .hadiah-kapi svg {
          display: block;
          width: 100%;
          height: auto;
          overflow: visible;
        }

        .hadiah-kapi .meriah .badan-kapi {
          animation: kapi-lompat .5s ease-in-out infinite;
          transform-origin: center bottom;
        }

        .hadiah-kapi .meriah .tangan-kiri {
          animation: kapi-tepuk-kiri .28s ease-in-out infinite;
        }

        .hadiah-kapi .meriah .tangan-kanan {
          animation: kapi-tepuk-kanan .28s ease-in-out infinite;
        }

        .hadiah-kapi .stiker {
          position: relative;
          display: inline-block;
          margin: 12px 0 2px;
          padding: 10px 16px;
          background: #fff;
          border: 2px dashed #b18ad6;
          border-radius: 30px;
          font-weight: bold;
        }

        .hadiah-kapi .konfeti-area {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .hadiah-kapi .konfeti {
          position: absolute;
          top: -25px;
          width: 10px;
          height: 17px;
          border-radius: 3px;
          animation: kapi-konfeti 2.8s linear infinite;
        }

        @keyframes kapi-goyang {
          from { transform: rotate(-10deg) scale(1); }
          to { transform: rotate(10deg) scale(1.08); }
        }

        @keyframes kapi-lompat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        @keyframes kapi-tepuk-kiri {
          0%, 100% { transform: translateX(-9px); }
          50% { transform: translateX(10px); }
        }

        @keyframes kapi-tepuk-kanan {
          0%, 100% { transform: translateX(9px); }
          50% { transform: translateX(-10px); }
        }

        @keyframes kapi-konfeti {
          to { transform: translateY(650px) rotate(620deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          .hadiah-kapi *,
          .hadiah-kapi .meriah * {
            animation: none !important;
          }
          .hadiah-kapi .konfeti-area { display: none; }
        }
      `}</style>

      {tahap === "siap" && (
        <button
          type="button"
          className="pengaturan-suara"
          onClick={() => setSuara(!suara)}
          aria-pressed={suara}
        >
          {suara ? "🔊 Suara aktif" : "🔇 Suara mati"}
        </button>
      )}

      <div aria-live="polite">
        {!terbuka ? (
          <>
            <span
              aria-hidden="true"
              className={`kotak-hadiah ${
                tahap === "membuka" ? "bergoyang" : ""
              }`}
            >
              🎁
            </span>

            <h3>
              {tahap === "membuka"
                ? "Apa ya isi hadiahnya? 👀"
                : "Ada hadiah dari Kapi!"}
            </h3>

            <p>Kamu sudah berusaha. Saatnya merayakan!</p>

            <button
              type="button"
              onClick={bukaHadiah}
              disabled={tahap === "membuka"}
            >
              {tahap === "membuka"
                ? "✨ Membuka hadiah..."
                : "🎁 Buka hadiah dari Kapi!"}
            </button>
          </>
        ) : (
          <>
            <h3>Yeeey! Kamu berhasil sampai akhir! 🎉</h3>

            <div
              className={`panggung ${
                tahap === "meriah" ? "meriah" : ""
              }`}
            >
              <svg
                viewBox="0 0 240 250"
                role="img"
                aria-label="Kapi si kapibara merayakan keberhasilanmu"
              >
                <ellipse
                  cx="120" cy="232" rx="66" ry="10"
                  fill="#46345c" opacity=".12"
                />

                <g
                  className="badan-kapi"
                  stroke="#644833"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {/* Badan dan kaki */}
                  <ellipse
                    cx="120" cy="168" rx="61" ry="65"
                    fill="#c99b71"
                  />
                  <ellipse
                    cx="120" cy="181" rx="38" ry="42"
                    fill="#e8c7a1" stroke="none"
                  />
                  <ellipse
                    cx="83" cy="222" rx="24" ry="13"
                    fill="#c99b71"
                  />
                  <ellipse
                    cx="157" cy="222" rx="24" ry="13"
                    fill="#c99b71"
                  />

                  {/* Telinga dan kepala */}
                  <circle cx="77" cy="62" r="17" fill="#c99b71" />
                  <circle cx="160" cy="62" r="17" fill="#c99b71" />
                  <circle
                    cx="77" cy="62" r="8"
                    fill="#e9b0a0" stroke="none"
                  />
                  <circle
                    cx="160" cy="62" r="8"
                    fill="#e9b0a0" stroke="none"
                  />
                  <rect
                    x="60" y="65" width="120" height="91" rx="40"
                    fill="#d8ae82"
                  />

                  {/* Mata tersenyum */}
                  <path d="M79 103 Q87 91 95 103" fill="none" />
                  <path d="M143 103 Q151 91 159 103" fill="none" />

                  {/* Pipi dan moncong */}
                  <ellipse
                    cx="79" cy="116" rx="12" ry="7"
                    fill="#edac9e" stroke="none"
                  />
                  <ellipse
                    cx="160" cy="116" rx="12" ry="7"
                    fill="#edac9e" stroke="none"
                  />
                  <ellipse
                    cx="120" cy="122" rx="24" ry="18"
                    fill="#ebcba7" stroke="none"
                  />
                  <ellipse
                    cx="120" cy="115" rx="7" ry="5"
                    fill="#644833" stroke="none"
                  />
                  <path
                    d="M120 121 L120 126 M110 127 Q120 138 130 127"
                    fill="none"
                  />

                  {/* Aksesori Kapi */}
                  <path
                    d="M78 149 Q120 170 163 149 L155 168
                       Q120 184 85 168 Z"
                    fill="#91dec2"
                  />

                  {/* Kedua tangan bergerak saling mendekat */}
                  <g className="tangan-kiri">
                    <ellipse
                      cx="94" cy="178" rx="18" ry="25"
                      transform="rotate(-28 94 178)"
                      fill="#d8ae82"
                    />
                  </g>
                  <g className="tangan-kanan">
                    <ellipse
                      cx="146" cy="178" rx="18" ry="25"
                      transform="rotate(28 146 178)"
                      fill="#d8ae82"
                    />
                  </g>

                  {/* Daun di kepala */}
                  <path
                    d="M120 65 Q100 39 117 35 Q133 39 120 65"
                    fill="#92d5a1"
                  />
                  <path
                    d="M120 65 Q124 37 141 44 Q145 58 120 65"
                    fill="#b3e4a5"
                  />
                </g>
              </svg>
            </div>

            <div className="stiker">🌟 Penjelajah Data 🌟</div>
            <p>
              Tepuk tangan untuk usahamu!
              <br />
              Kapi bangga kamu sudah menyelesaikan evaluasi. 💚
            </p>

            {tahap === "selesai" && (
              <button type="button" onClick={ulangi}>
                🎁 Buka hadiah lagi
              </button>
            )}
          </>
        )}
      </div>

      {tahap === "meriah" && (
        <div className="konfeti-area" aria-hidden="true">
          {Array.from({ length: 45 }, (_, i) => (
            <span
              key={i}
              className="konfeti"
              style={{
                left: `${(i * 37) % 100}%`,
                background: [
                  "#ff87ae", "#ffcf57", "#75d9ba",
                  "#ad8aed", "#74c6f2",
                ][i % 5],
                animationDelay: `${(i % 9) * 0.14}s`,
                animationDuration: `${2 + (i % 4) * 0.3}s`,
              }}
            />
          ))}
        </div>
      )}
    </section>
  );
}