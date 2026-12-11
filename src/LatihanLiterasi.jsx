import { useState } from 'react'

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