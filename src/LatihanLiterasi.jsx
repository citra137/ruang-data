import { useState, useEffect, useRef } from 'react'

const soal = [
  {
    judul: 'Memilih antrean kantin',
    indikator: 'Penalaran',
    cerita: 'Waktu tunggu di loket A selama tiga hari adalah 6, 7, dan 8 menit. Di loket B waktunya 4, 5, dan 27 menit. Pada hari ketiga, mesin kasir di loket B sempat rusak.',
    pertanyaan: 'Jika kamu ingin memilih loket dengan waktu tunggu paling singkat pada hari biasa, loket mana yang kamu pilih? Bandingkan mean dan median kedua loket, lalu jelaskan alasanmu.',
    petunjuk: 'Hitung mean dan median kedua loket. Perhatikan pengaruh waktu tunggu 27 menit terhadap mean loket B.',
    pembahasan: 'Loket A memiliki mean 7 menit dan median 7 menit. Loket B memiliki mean 12 menit dan median 5 menit. Untuk menggambarkan waktu tunggu pada hari biasa, median lebih sesuai karena waktu 27 menit terjadi saat mesin kasir rusak. Jadi, pilih loket B.',
  },
  {
    judul: 'Penjualan jus di bazar',
    indikator: 'Merumuskan model matematika',
    cerita: 'Selama empat hari bazar, rata-rata penjualan jus adalah 10 gelas per hari. Penjualan tiga hari pertama berturut-turut adalah 8, 9, dan 11 gelas.',
    pertanyaan: 'Misalkan x adalah jumlah gelas yang terjual pada hari keempat. Tulis persamaan yang sesuai, lalu tentukan nilai x.',
    petunjuk: 'Jumlah penjualan tiga hari pertama adalah 28 gelas. Bagaimana cara menuliskan rata-rata selama empat hari?',
    pembahasan: 'Jumlah penjualan selama empat hari adalah 28 + x. Persamaannya (28 + x) ÷ 4 = 10. Jadi, 28 + x = 40 dan x = 12 gelas.',
  },
  {
    judul: 'Peminjaman buku',
    indikator: 'Menerapkan konsep dan prosedur',
    cerita: 'Di perpustakaan, 2 siswa meminjam masing-masing 1 buku, 3 siswa meminjam masing-masing 2 buku, dan 1 siswa meminjam 4 buku.',
    pertanyaan: 'Berapa rata-rata buku yang dipinjam per siswa? Berapa modusnya? Tunjukkan cara menghitungnya.',
    petunjuk: 'Kalikan jumlah buku dengan banyak siswa pada tiap kelompok. Untuk modus, cari jumlah buku yang dipinjam oleh paling banyak siswa.',
    pembahasan: 'Total buku = (1 × 2) + (2 × 3) + (4 × 1) = 12 buku. Total siswa = 2 + 3 + 1 = 6. Mean = 12 ÷ 6 = 2 buku per siswa. Modusnya 2 buku karena dipinjam oleh 3 siswa, frekuensi tertinggi.',
  },
  {
    judul: 'Perjalanan ke sekolah',
    indikator: 'Menafsirkan dan mengevaluasi hasil',
    cerita: 'Waktu perjalanan Dika ke sekolah selama lima hari adalah 10, 11, 12, 13, dan 64 menit. Pada hari terakhir, jalan ditutup. Rani menghitung mean sebesar 22 menit dan menyimpulkan bahwa sebagian besar perjalanan berlangsung sekitar 22 menit.',
    pertanyaan: 'Apakah perhitungan dan kesimpulan Rani sama-sama tepat? Pilih ukuran yang lebih mewakili perjalanan Dika pada hari biasa dan jelaskan alasannya.',
    petunjuk: 'Bandingkan angka 22 menit dengan empat waktu perjalanan pertama. Berapa nilai tengah dari kelima data?',
    pembahasan: 'Mean 22 menit benar karena 110 ÷ 5 = 22. Kesimpulannya kurang tepat karena empat dari lima perjalanan hanya memakan waktu 10–13 menit. Median 12 menit lebih mewakili hari biasa.',
  },
]

export default function LatihanLiterasi() {
  const [nomor, setNomor] = useState(0)
  const [jawaban, setJawaban] = useState({})
  const [tampilPembahasan, setTampilPembahasan] = useState(false)
  const aktif = soal[nomor]
  const teksJawaban = jawaban[nomor] ?? ''

  function pindahSoal(tujuan) {
    setNomor(tujuan)
    setTampilPembahasan(false)
  }

  return (
    <section aria-label="Soal latihan literasi">
      <p><strong>Soal {nomor + 1} dari {soal.length}</strong> · {aktif.indikator}</p>
      <h3>{aktif.judul}</h3>
      <p>{aktif.cerita}</p>
      <p><strong>{aktif.pertanyaan}</strong></p>

      <details key={nomor}>
        <summary>Buka petunjuk</summary>
        <p>{aktif.petunjuk}</p>
      </details>

      <label htmlFor="jawaban-literasi">Jawaban dan alasanmu</label>
      <textarea
        id="jawaban-literasi"
        rows={4}
        style={{ width: '100%', font: 'inherit', padding: '10px' }}
        placeholder="Tulis cara berpikirmu di sini…"
        value={teksJawaban}
        onChange={(event) => {
          setJawaban({ ...jawaban, [nomor]: event.target.value })
          setTampilPembahasan(false)
        }}
      />

      <AsistenKapi
        key={nomor}
        soalId={nomor}
        jawabanSiswa={teksJawaban}
      />

      <button
        type="button"
        disabled={!teksJawaban.trim()}
        onClick={() => setTampilPembahasan(true)}
      >
        Lihat pembahasan
      </button>

      {tampilPembahasan && (
        <div role="status">
          <h4>Bandingkan dengan jawabanmu</h4>
          <p>{aktif.pembahasan}</p>
        </div>
      )}

      {nomor > 0 && (
        <button type="button" onClick={() => pindahSoal(nomor - 1)}>
          Soal sebelumnya
        </button>
      )}
      {nomor < soal.length - 1 && (
        <button type="button" onClick={() => pindahSoal(nomor + 1)}>
          Soal berikutnya
        </button>
      )}
    </section>
  )
}

// TAMBAHAN: asisten belajar yang menghubungi backend.
function AsistenKapi({ soalId, jawabanSiswa }) {
  const [terbuka, setTerbuka] = useState(false)
  const [pesan, setPesan] = useState('')
  const [percakapan, setPercakapan] = useState([])
  const [memuat, setMemuat] = useState(false)
  const [kesalahan, setKesalahan] = useState('')
  const pengendali = useRef(null)

  useEffect(() => {
    return () => pengendali.current?.abort()
  }, [])

  async function kirimPesan() {
    const pertanyaan = pesan.trim()
    if (!pertanyaan || memuat) return

    setMemuat(true)
    setKesalahan('')

    const kontrol = new AbortController()
    pengendali.current = kontrol

    const batasWaktu = window.setTimeout(
      () => kontrol.abort(),
      45000
    )

    try {
      const respons = await fetch('/.netlify/functions/kapi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: kontrol.signal,
        body: JSON.stringify({
          soalId,
          jawabanSiswa: jawabanSiswa.slice(0, 2000),
          pesan: pertanyaan,
          riwayat: percakapan.slice(-8),
        }),
      })

      const data = await respons.json().catch(() => null)

      if (!respons.ok) {
        throw new Error(
          data?.error ||
          'Backend Kapi belum tersedia. Pastikan pengaturan Netlify sudah selesai.'
        )
      }

      if (typeof data?.balasan !== 'string' || !data.balasan.trim()) {
        throw new Error('Balasan Kapi kosong. Coba kirim lagi.')
      }

      setPercakapan((lama) => [
        ...lama,
        { role: 'user', content: pertanyaan },
        { role: 'assistant', content: data.balasan },
      ])

      setPesan('')
    } catch (error) {
      setKesalahan(
        error.name === 'AbortError'
          ? 'Permintaan terhenti atau terlalu lama. Silakan coba lagi.'
          : error.message
      )
    } finally {
      window.clearTimeout(batasWaktu)
      setMemuat(false)
    }
  }

  return (
    <aside
      aria-label="Asisten belajar Kapi"
      style={{
        margin: '20px 0',
        padding: '18px',
        border: '2px solid #b8a4df',
        borderRadius: '20px',
        background: '#f5eeff',
        color: '#212b50',
      }}
    >
      <button
        type="button"
        aria-expanded={terbuka}
        onClick={() => setTerbuka(!terbuka)}
      >
        {terbuka ? '🐾 Tutup Tanya Kapi' : '🐾 Tanya Kapi'}
      </button>

      {terbuka && (
        <>
          <h3>Belajar bersama Kapi 🌷</h3>
          <p>
            Ceritakan bagian yang sulit. Kapi akan membantu
            satu langkah dulu, lalu kamu coba lanjutkan.
          </p>
          <p style={{ fontSize: '0.9em' }}>
            Pesan dan jawaban pada soal ini dikirim ke layanan AI.
            Cukup tulis tentang soal, tanpa data pribadi.
          </p>

          {percakapan.map((item, indeks) => (
            <div
              key={indeks}
              style={{
                margin: '10px 0',
                padding: '12px',
                borderRadius: '14px',
                background: item.role === 'user' ? '#fff' : '#dcf5eb',
                whiteSpace: 'pre-wrap',
                overflowWrap: 'anywhere',
              }}
            >
              <strong>
                {item.role === 'user' ? 'Kamu' : '🐾 Kapi'}
              </strong>
              <p style={{ margin: '6px 0 0' }}>{item.content}</p>
            </div>
          ))}

          <label htmlFor={`pesan-kapi-${soalId}`}>
            Apa yang ingin kamu tanyakan?
          </label>
          <textarea
            id={`pesan-kapi-${soalId}`}
            rows={3}
            maxLength={1000}
            value={pesan}
            disabled={memuat}
            onChange={(event) => setPesan(event.target.value)}
            placeholder="Contoh: Aku bingung membedakan mean dan median."
            style={{
              boxSizing: 'border-box',
              width: '100%',
              padding: '12px',
              margin: '8px 0',
              borderRadius: '12px',
              font: 'inherit',
            }}
          />

          <button
            type="button"
            onClick={kirimPesan}
            disabled={memuat || !pesan.trim()}
          >
            {memuat ? 'Kapi sedang berpikir…' : 'Kirim ke Kapi 🐾'}
          </button>

          <p role="status" aria-live="polite">
            {memuat ? 'Tunggu sebentar, ya…' : ''}
          </p>

          {kesalahan && (
            <p role="alert" style={{ color: '#9c2525' }}>
              {kesalahan}
            </p>
          )}

          <p style={{ fontSize: '0.9em' }}>
            Jawaban AI bisa keliru. Periksa kembali perhitungannya
            dan diskusikan dengan guru jika ragu.
          </p>
        </>
      )}
    </aside>
  )
}