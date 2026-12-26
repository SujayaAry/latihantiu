/* ===== BANK SOAL: KEMAMPUAN NUMERIK (16 soal) =====
   Sumber: Try_Out_SKD_CASN_2027_Part_7.docx (nomor soal dan gambar mengikuti urutan file js: verbal, numerik, figural).
   Gambar: [gambar:gambar/no<nomor>_soal], [gambar:gambar/no<nomor>_opsi<A-E>],
           [gambar:gambar/no<nomor>_pembahasan<urutan>]  (ekstensi dicari otomatis oleh index.html)
   Tabel: [tabel:Judul1|Judul2//a|b//c|d] atau [tabel0:...] tanpa baris judul.
   Satu opsi bobot 5 (kunci), sisanya bobot 0. Opsi diacak otomatis saat ujian. */
window.BANK_SOAL = window.BANK_SOAL || {};
window.BANK_SOAL['kemampuan-numerik'] = {
  indikator: 'Kemampuan Numerik',
  soal: [
    // ----- No. 12 ----- (dokumen no. 38)
    {
      "soal": "Hasil dari (2 + 2/3) ÷ (1 − 2/3) × (1/3 − 3) = ...",
      "opsi": [
        {
          "teks": "−64/3",
          "bobot": 5,
          "pembahasan": "(2 + 2/3) ÷ (1 − 2/3) × (1/3 − 3)\n= (6/3 + 2/3) ÷ (3/3 − 2/3) × (1/3 − 9/3)\n= (8/3) ÷ (1/3) × (−8/3)\n= (8/3) × (3/1) × (−8/3)\n= 8 × (−8/3)\n= −64/3"
        },
        {
          "teks": "−16",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "16",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "−8",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "8",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 13 ----- (dokumen no. 39)
    {
      "soal": "Estimasi terdekat dari hasil perhitungan (643 × 76) / 29 berada pada nilai ...",
      "opsi": [
        {
          "teks": "1.100",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "1.300",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "1.500",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "1.700",
          "bobot": 5,
          "pembahasan": "(643 × 76) / 29\nPakai pendekatan:\nKarena: 29 × 22 = 638\nmaka: 643/29 ≈ 22\nSehingga: 22 × 76 = 1.672\nNilai sekitar:\n(643 × 76) / 29 ≈ 22 × 76 = 1.672\nNilai yang paling mendekati adalah 1.700."
        },
        {
          "teks": "1.900",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 14 ----- (dokumen no. 40)
    {
      "soal": "Perhatikan tabel berikut.[tabel:Suku ke-|Nilai//4|29//7|47//11|71//16|101//22|137//29|179//37|227//46|?]Nilai suku ke-46 adalah ...",
      "opsi": [
        {
          "teks": "257",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "263",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "269",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "275",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "281",
          "bobot": 5,
          "pembahasan": "Lihat pola pada kolom nilai:\nSuku ke-4 → 6(4) + 5 = 29\nSuku ke-7 → 6(7) + 5 = 47\nSuku ke-11 → 6(11) + 5 = 71\nSuku ke-16 → 6(16) + 5 = 101\nSuku ke-22 → 6(22) + 5 = 137\nJadi, polanya adalah\nUn = 6n + 5\nMaka untuk suku ke-46:\nU46 = 6(46) + 5 = 276 + 5 = 281"
        }
      ]
    },
    // ----- No. 15 ----- (dokumen no. 41)
    {
      "soal": "Perhatikan pola bilangan pada tabel di bawah ini![tabel:Kolom A|Kolom B//2|10//5|55//7|105//9|171//11|?]Nilai yang tepat untuk mengisi tanda tanya (?) adalah ...",
      "opsi": [
        {
          "teks": "235",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "242",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "248",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "253",
          "bobot": 5,
          "pembahasan": "Perhatikan bilangan pada setiap kolom. Bilangan pada kolom B diperoleh dari:\nB = A(2A + 1)[tabel:Kolom A|Kolom B|Pola//2|10|2(2(2) + 1) = 10//5|55|5(2(5) + 1) = 55//7|105|7(2(7) + 1) = 105//9|171|9(2(9) + 1) = 171//11|?|11(2(11) + 1) = 253]Maka, nilai yang tepat untuk mengisi tanda tanya (?) adalah 253."
        },
        {
          "teks": "264",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 16 ----- (dokumen no. 42)
    {
      "soal": "Perhatikan pola bilangan pada tabel berikut![tabel0:4|7|x//6|9|69//5|8|54]Nilai x yang tepat adalah ...",
      "opsi": [
        {
          "teks": "33",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "35",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "37",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "39",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "41",
          "bobot": 5,
          "pembahasan": "Amati pola pada setiap baris. Angka pada kolom ketiga diperoleh dari:\n(angka kedua)² − 2(angka pertama)[tabel0:4|7|x|//6|9|69|9² − 2(6) = 81 − 12 = 69//5|8|54|8² − 2(5) = 64 − 10 = 54]Maka pada baris pertama: 7² − 2(4) = 49 − 8 = 41\nJadi x = 41"
        }
      ]
    },
    // ----- No. 17 ----- (dokumen no. 43)
    {
      "soal": "Sebuah pusat distribusi membandingkan rata-rata jumlah paket yang diangkut setiap kendaraan dalam beberapa skenario pengiriman. Pasangan pembagian yang menghasilkan jumlah paket per kendaraan yang sama adalah ...",
      "opsi": [
        {
          "teks": "1.344 ÷ 32 sama dengan 1.560 ÷ 39",
          "bobot": 0,
          "pembahasan": "1.344 ÷ 32 = 1.560 ÷ 39\n42 ≠ 40 (Tidak Sama)"
        },
        {
          "teks": "1.296 ÷ 27 sama dengan 1.632 ÷ 34",
          "bobot": 5,
          "pembahasan": "Pilihan yang tepat adalah yang menghasilkan nilai pembagian yang sama.\n1.296 ÷ 27 = 1.632 ÷ 34\n48 = 48 (Sama)\nJadi, pasangan pembagian yang menghasilkan nilai sama adalah 1.296 ÷ 27 sama dengan 1.632 ÷ 34."
        },
        {
          "teks": "1.575 ÷ 35 sama dengan 1.680 ÷ 40",
          "bobot": 0,
          "pembahasan": "1.575 ÷ 35 = 1.680 ÷ 40\n45 ≠ 42 (Tidak Sama)"
        },
        {
          "teks": "1.764 ÷ 42 sama dengan 1.620 ÷ 36",
          "bobot": 0,
          "pembahasan": "1.764 ÷ 42 = 1.620 ÷ 36\n42 ≠ 45 (Tidak Sama)"
        },
        {
          "teks": "1.725 ÷ 25 sama dengan 1.960 ÷ 28",
          "bobot": 0,
          "pembahasan": "1.725 ÷ 25 = 1.960 ÷ 28\n69 ≠ 70 (Tidak Sama)"
        }
      ]
    },
    // ----- No. 18 ----- (dokumen no. 44)
    {
      "soal": "Sebuah penyelenggara konferensi menghitung kapasitas tempat duduk berdasarkan jumlah baris dan banyak kursi per baris. Pasangan perkalian yang menghasilkan jumlah kursi keseluruhan yang sama adalah ...",
      "opsi": [
        {
          "teks": "28 × 54 sama dengan 36 × 42",
          "bobot": 5,
          "pembahasan": "Pilihan yang tepat adalah pasangan perkalian yang menghasilkan nilai yang sama.\n28 × 54 = 36 × 42\nBagi kedua ruas dengan 6 × 7.\n4 × 9 = 6 × 6\n36 = 36 (Sama)\nJadi, pasangan perkalian yang menghasilkan nilai sama adalah 28 × 54 sama dengan 36 × 42."
        },
        {
          "teks": "26 × 48 sama dengan 32 × 40",
          "bobot": 0,
          "pembahasan": "26 × 48 = 32 × 40\nBagi kedua ruas dengan 2 × 8.\n13 × 6 ≠ 4 × 20\n78 ≠ 80 (Tidak Sama)"
        },
        {
          "teks": "34 × 45 sama dengan 30 × 52",
          "bobot": 0,
          "pembahasan": "34 × 45 = 30 × 52\nBagi kedua ruas dengan 2 × 5.\n17 × 9 ≠ 6 × 26\n153 ≠ 156 (Tidak Sama)"
        },
        {
          "teks": "35 × 44 sama dengan 28 × 56",
          "bobot": 0,
          "pembahasan": "35 × 44 = 28 × 56\nBagi kedua ruas dengan 7 × 4.\n5 × 11 ≠ 7 × 8\n55 ≠ 56 (Tidak Sama)"
        },
        {
          "teks": "42 × 36 sama dengan 27 × 54",
          "bobot": 0,
          "pembahasan": "42 × 36 = 27 × 54\nBagi kedua ruas dengan 3 × 9.\n14 × 4 ≠ 3 × 18\n56 ≠ 54 (Tidak Sama)"
        }
      ]
    },
    // ----- No. 19 ----- (dokumen no. 45)
    {
      "soal": "Dalam kegiatan inventarisasi perlengkapan, seorang petugas memeriksa beberapa pasangan hasil perhitungan. Pasangan operasi yang menghasilkan nilai sama adalah ...",
      "opsi": [
        {
          "teks": "1.176 ÷ 28 sama dengan 6 × 8",
          "bobot": 0,
          "pembahasan": "1.176 ÷ 28 = 6 × 8\n42 ≠ 48 (Tidak Sama)"
        },
        {
          "teks": "1.365 ÷ 21 sama dengan 11 × 6",
          "bobot": 0,
          "pembahasan": "1.365 ÷ 21 = 11 × 6\n65 ≠ 66 (Tidak Sama)"
        },
        {
          "teks": "1.248 ÷ 24 sama dengan 13 × 4",
          "bobot": 5,
          "pembahasan": "Hitung masing-masing operasi.\n1.248 ÷ 24 = 13 × 4\n52 = 52 (Sama)\nJadi, pasangan operasi yang menghasilkan nilai sama adalah 1.248 ÷ 24 sama dengan 13 × 4."
        },
        {
          "teks": "1.560 ÷ 30 sama dengan 9 × 6",
          "bobot": 0,
          "pembahasan": "1.560 ÷ 30 = 9 × 6\n52 ≠ 54 (Tidak Sama)"
        },
        {
          "teks": "1.750 ÷ 25 sama dengan 8 × 9",
          "bobot": 0,
          "pembahasan": "1.750 ÷ 25 = 8 × 9\n70 ≠ 72 (Tidak Sama)"
        }
      ]
    },
    // ----- No. 20 ----- (dokumen no. 46)
    {
      "soal": "Jika 6 pekerja dapat menyelesaikan sebuah pekerjaan dalam 3 jam, berapa lamakah pekerjaan tersebut dapat diselesaikan oleh 5 pekerja?",
      "opsi": [
        {
          "teks": "3 jam",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "3 1/15 jam",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "3 1/5 jam",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "3 3/5 jam",
          "bobot": 5,
          "pembahasan": "6 pekerja → 3 jam\n5 pekerja → x jam\nSemakin banyak pekerja, semakin singkat waktu pengerjaannya, sehingga gunakan perbandingan berbalik nilai.\n6/5 = x/3\n5x = 6 × 3\nx = 18/5\nx = 3 3/5"
        },
        {
          "teks": "4 jam",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 21 ----- (dokumen no. 47)
    {
      "soal": "Berapakah nilai dari 4a + 3b?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) 2a − b = 7\n(2) 12a + 9b = 117",
      "opsi": [
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
          "bobot": 5,
          "pembahasan": "(1) 2a − b = 7\nUbah persamaan menjadi:\nb = 2a − 7\nSubstitusikan ke bentuk yang ditanyakan:\n4a + 3b = 4a + 3(2a − 7)\n= 4a + 6a − 21\n= 10a − 21\nKarena nilai a belum diketahui, nilai 4a + 3b tidak dapat ditentukan secara pasti.\nPernyataan (1) SAJA tidak cukup.\n(2) 12a + 9b = 117\nKedua ruas dibagi 3, sehingga diperoleh\n4a + 3b = 39\nNilai yang ditanyakan sudah pasti, yaitu 39.\nPernyataan (2) SAJA cukup.\nJadi, pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup."
        },
        {
          "teks": "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 22 ----- (dokumen no. 48)
    {
      "soal": "Sebuah perusahaan menggunakan dua kelompok pompa untuk mengosongkan dua kolam dengan volume air yang sama. Setiap pompa memiliki kemampuan kerja yang sama dan dapat beroperasi secara bersamaan.\nBerikut data kedua kelompok pompa tersebut.[tabel:Kelompok|Jumlah Pompa|Waktu Penyelesaian//Kelompok A|9 unit|16 jam//Kelompok B|n unit|t jam]Pertanyaan Utama:\nApakah Kelompok B dapat menyelesaikan pekerjaan dalam waktu paling lama 12 jam?\nPilihlah informasi yang dapat digunakan untuk menjawab pertanyaan tersebut!\n(1) Kelompok B menggunakan 16 unit pompa.\n(2) Kelompok B menggunakan sedikitnya 12 unit pompa.",
      "opsi": [
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
          "bobot": 5,
          "pembahasan": "Diketahui:\nKelompok A = 9 pompa, 16 jam.\nKelompok B = n pompa, t jam.[tabel:Jumlah Pompa|Waktu Penyelesaian//9 unit|16 jam//n unit|t jam]Setiap pompa memiliki kemampuan kerja yang sama, sehingga soal dapat diselesaikan dengan perbandingan berbalik nilai.\nt = (9 × 16)/n\nt = 144/n\nDitanyakan apakah t ≤ 12 jam?\nPernyataan (1): Kelompok B menggunakan 16 unit pompa.\nDiketahui n = 16\nMaka,\nt = 144/n\nt = 144/16\n= 9 jam\nKarena 9 ≤ 12, Kelompok B dapat menyelesaikan pekerjaan dalam waktu paling lama 12 jam.\nPernyataan (1) SAJA cukup.\nPernyataan (2): Kelompok B menggunakan sedikitnya 12 unit pompa.\nDiketahui n ≥ 12\nKarena,\nt = 144/n\nMaka,\nt ≤ 144/12\nt ≤ 12\nArtinya, Kelompok B pasti dapat menyelesaikan pekerjaan dalam waktu paling lama 12 jam.\nPernyataan (2) SAJA cukup.\nJadi, pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup."
        },
        {
          "teks": "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 23 ----- (dokumen no. 49)
    {
      "soal": "Sebuah pabrik roti mengoperasikan 18 oven pada lini A, dengan setiap oven mampu menghasilkan 40 roti per jam. Sementara itu, lini B menggunakan m oven dengan kemampuan setiap oven menghasilkan n roti per jam.\nBerapakah jumlah roti yang dapat diproduksi lini B setiap jam?\nPilihlah informasi yang dapat digunakan untuk menjawab pertanyaan tersebut!\n(1) Jumlah oven pada lini B adalah 6 unit lebih sedikit daripada lini A.\n(2) Kemampuan produksi setiap oven pada lini B adalah 50% lebih tinggi daripada setiap oven pada lini A.",
      "opsi": [
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
          "bobot": 5,
          "pembahasan": "Diketahui:\nLini A:\n• Jumlah oven = 18 unit.\n• Kemampuan setiap oven = 40 roti/jam.\nLini B:\n• Jumlah oven = m unit.\n• Kemampuan setiap oven = n roti/jam.\nDitanyakan jumlah produksi lini B = m × n\nPernyataan (1): Jumlah oven pada lini B adalah 6 unit lebih sedikit daripada lini A.\nm = 18 − 6 = 12\nJumlah produksi lini B = 12 × n\nKarena nilai n belum diketahui, jumlah produksi belum dapat ditentukan.\nPernyataan (1) SAJA tidak cukup.\nPernyataan (2): Kemampuan produksi setiap oven pada lini B adalah 50% lebih tinggi daripada setiap oven pada lini A.\nn = 40 + (50% × 40)\nn = 40 + 20 = 60\nJumlah produksi lini B = m × 60\nKarena nilai m belum diketahui, jumlah produksi belum dapat ditentukan.\nPernyataan (2) SAJA tidak cukup.\nGabungan Pernyataan (1) dan (2)\nDiketahui:\nm = 12\nn = 60\nMaka jumlah produksi lini B = m × n\n= 12 × 60\n= 720 roti/jam\nSehingga, jumlah roti yang dapat diproduksi lini B setiap jam adalah 720 roti.\nJadi, DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup."
        },
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 24 ----- (dokumen no. 50)
    {
      "soal": "Sebuah tangki air diisi menggunakan beberapa keran dengan debit yang sama. Jika jumlah keran ditambah 5, apakah tangki dapat terisi penuh dalam waktu kurang dari 10 menit?\nPilihlah informasi yang dapat digunakan untuk menjawab pertanyaan tersebut!\n(1) Kapasitas tangki air adalah 18.000 liter.\n(2) Sebanyak 15 keran dapat mengisi penuh tangki tersebut dalam waktu 12 menit.",
      "opsi": [
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
          "bobot": 5,
          "pembahasan": "Diketahui:\n• Tambahan keran = 5 keran.\n• Debit setiap keran sama.\n• Volume air yang diisikan tetap.\nDitanyakan: apakah waktu pengisian setelah penambahan 5 keran kurang dari 10 menit?\nPernyataan (1): Kapasitas tangki air adalah 18.000 liter.\nDiketahui volume air yang harus diisikan sebanyak 18.000 liter. Namun, jumlah keran awal dan debit setiap keran belum diketahui sehingga waktu pengisian tidak dapat ditentukan.\nPernyataan (1) SAJA tidak cukup.\nPernyataan (2): Sebanyak 15 keran dapat mengisi penuh tangki tersebut dalam waktu 12 menit.\nJumlah keran setelah penambahan:\n15 + 5 = 20 keran[tabel:Jumlah Keran|Waktu//15 keran|12 menit//15 + 5 = 20 keran|x menit]Karena semakin banyak keran, waktu yang dibutuhkan semakin sedikit, maka digunakan perbandingan berbalik nilai.\nx = (15 × 12)/20\nx = (3 × 12)/4\nx = (3 × 3)/1\n= 9 menit\nKarena 9 menit < 10 menit, maka tangki terisi penuh dalam waktu kurang dari 10 menit.\nPernyataan (2) SAJA cukup.\nJadi, pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup."
        },
        {
          "teks": "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 25 ----- (dokumen no. 51)
    {
      "soal": "Sebuah perusahaan sedang menyusun anggaran promosi untuk peluncuran produk baru. Dua komponen yang diperhitungkan adalah biaya pembuatan poster dan iklan radio. Biaya iklan radio 40% lebih besar daripada biaya pembuatan poster.[tabel:Komponen|Anggaran//Pembuatan Poster|x//Iklan Radio|y]Pertanyaan Utama:\nBerapakah jumlah anggaran pembuatan poster dan iklan radio?\nPilihlah informasi yang dapat digunakan untuk menjawab pertanyaan tersebut!\nPernyataan (1):\nAnggaran pembuatan poster sebesar Rp4.500.000,00.\nPernyataan (2):\nAnggaran iklan radio sebesar Rp6.300.000,00.",
      "opsi": [
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
          "bobot": 5,
          "pembahasan": "Diketahui biaya iklan radio 40% lebih besar daripada biaya poster.\ny = x + 40%x\ny = 1,4x\nDitanya: Berapakah jumlah anggaran pembuatan poster dan iklan radio?\nx + y\nPernyataan (1): Anggaran pembuatan poster sebesar Rp4.500.000,00.\nDiketahui:\nx = 4.500.000\nAnggaran iklan radio:\ny = 1,4 × 4.500.000\ny = 6.300.000\nMaka jumlah anggaran:\nx + y = 4.500.000 + 6.300.000\n= 10.800.000\nPernyataan (1) SAJA cukup.\nPernyataan (2): Anggaran iklan radio sebesar Rp6.300.000,00.\nDiketahui:\ny = 6.300.000\nKarena:\ny = 1,4x\n1,4x = 6.300.000\nx = 6.300.000 / 1,4\n= 4.500.000\nMaka jumlah anggaran:\nx + y = 4.500.000 + 6.300.000\n= 10.800.000\nPernyataan (2) SAJA cukup.\nJadi, Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup."
        },
        {
          "teks": "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 26 ----- (dokumen no. 52)
    {
      "soal": "Sebuah pusat distribusi menggunakan dua kelompok mesin penyortir untuk memproses jumlah paket yang sama. Setiap mesin memiliki kemampuan kerja yang sama dan dapat beroperasi secara bersamaan. Berikut data kedua kelompok tersebut.[tabel:Kelompok|Jumlah Mesin|Waktu Penyelesaian//Kelompok A|5 unit|18 menit//Kelompok B|n unit|t menit]Pertanyaan Utama:\nApakah Kelompok B dapat menyelesaikan pekerjaan dalam waktu paling lama 10 menit?\nPilihlah informasi yang dapat digunakan untuk menjawab pertanyaan tersebut!\nPernyataan (1):\nKelompok B menggunakan 10 unit mesin penyortir.\nPernyataan (2):\nKelompok B menggunakan lebih dari 7 unit mesin penyortir.",
      "opsi": [
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
          "bobot": 5,
          "pembahasan": "Diketahui:\nKelompok A = 5 mesin, 18 menit.\nKelompok B = n mesin, t menit.[tabel:Jumlah Mesin|Waktu Penyelesaian//5 unit|18 menit//n unit|t menit]Setiap mesin memiliki kemampuan kerja yang sama, sehingga soal dapat diselesaikan dengan perbandingan berbalik nilai.\nt = (5 × 18)/n\nt = 90/n\nDitanyakan apakah t ≤ 10 menit?\nPernyataan (1): Kelompok B menggunakan 10 unit mesin penyortir.\nDiketahui n = 10\nMaka,\nt = 90/n\nt = 90/10\n= 9 menit\nKarena 9 ≤ 10, kelompok B dapat menyelesaikan pekerjaan dalam waktu paling lama 10 menit.\nPernyataan (1) SAJA cukup.\nPernyataan (2): Kelompok B menggunakan lebih dari 7 unit mesin penyortir.\nDiketahui n > 7\nJika n = 8, maka:\nt = 90/8 = 11,25 menit\nKarena 11,25 > 10, jawabannya Tidak.\nJika n = 10, maka:\nt = 90/10 = 9 menit\nKarena 9 ≤ 10, jawabannya Ya.\nSehingga, pernyataan (2) belum dapat memastikan apakah waktu penyelesaian paling lama 10 menit.\nPernyataan (2) SAJA tidak cukup.\nJadi, pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup."
        },
        {
          "teks": "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 27 ----- (dokumen no. 53)
    {
      "soal": "Perhatikan tabel berikut![tabel:Tahun|Demam Berdarah|Malaria//2015|35|40//2016|45|50//2017|40|55//2018|60|52//2019|55|48//2020|70|65//2021|65|60]Tabel di atas menunjukkan data rata-rata kasus penyakit demam berdarah dan malaria di Klinik Tombo Waras. Pada tahun berapakah selisih jumlah kasus demam berdarah dan malaria paling besar?",
      "opsi": [
        {
          "teks": "2017",
          "bobot": 5,
          "pembahasan": "Diketahui,[tabel:Tahun|Demam Berdarah|Malaria|Selisih//2015|35|40|5//2016|45|50|5//2017|40|55|15//2018|60|52|8//2019|55|48|7//2020|70|65|5//2021|65|60|5]Berdasarkan tabel di atas dapat dilihat bahwa selisih jumlah kasus demam berdarah dan malaria paling besar terjadi pada tahun 2017."
        },
        {
          "teks": "2018",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "2019",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "2020",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "2021",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    }
  ]
};
