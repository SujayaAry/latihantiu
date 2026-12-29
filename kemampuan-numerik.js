/* ===== BANK SOAL: KEMAMPUAN NUMERIK (80 soal) =====
   Sumber: Try_Out_SKD_CASN_2027_Part_7.docx Part_39.docx, Part_40.docx, dan Part_41.docx, Soal_Tryout_SKD_2026.docx (nomor soal dan gambar mengikuti urutan file js: verbal, numerik, figural).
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
    },
    // ----- No. 45 ----- (Part_39 no. 38)
    {
      "soal": "Nilai dari 455 × 42/35 adalah ...",
      "opsi": [
        {
          "teks": "536",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "546",
          "bobot": 5,
          "pembahasan": "455 × 42/35\n= (455 ÷ 35) × 42\n= 13 × 42\n= 546"
        },
        {
          "teks": "556",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "566",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "576",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 46 ----- (Part_39 no. 39)
    {
      "soal": "Sebuah perusahaan ekspedisi sedang menentukan kombinasi jumlah perjalanan dan kapasitas barang yang dapat diangkut pada setiap perjalanan. Kombinasi yang menghasilkan total kapasitas angkut yang sama adalah ...",
      "opsi": [
        {
          "teks": "16 × 450 sama dengan 20 × 350",
          "bobot": 0,
          "pembahasan": "16 × 450 = 7.200 dan 20 × 350 = 7.000\nMuatan tidak sama."
        },
        {
          "teks": "24 × 375 sama dengan 30 × 280",
          "bobot": 0,
          "pembahasan": "24 × 375 = 9.000 dan 30 × 280 = 8.400\nMuatan tidak sama."
        },
        {
          "teks": "28 × 320 sama dengan 32 × 280",
          "bobot": 5,
          "pembahasan": "28 × 320 = 8.960 dan 32 × 280 = 8.960\nMuatan sama.\nJadi, kombinasi yang menghasilkan total kapasitas angkut yang sama adalah 28 × 320 dan 32 × 280."
        },
        {
          "teks": "36 × 240 sama dengan 40 × 210",
          "bobot": 0,
          "pembahasan": "36 × 240 = 8.640 dan 40 × 210 = 8.400\nMuatan tidak sama."
        },
        {
          "teks": "27 × 280 sama dengan 30 × 240",
          "bobot": 0,
          "pembahasan": "27 × 280 = 7.560 dan 30 × 240 = 7.200\nMuatan tidak sama."
        }
      ]
    },
    // ----- No. 47 ----- (Part_39 no. 40)
    {
      "soal": "Sebuah gudang memiliki sejumlah kaleng minuman yang akan disusun ke dalam beberapa rak. Kombinasi yang menghasilkan jumlah kaleng pada setiap rak yang sama adalah ...",
      "opsi": [
        {
          "teks": "720 ÷ 18 sama dengan 950 ÷ 25",
          "bobot": 0,
          "pembahasan": "720 ÷ 18 = 40 dan 950 ÷ 25 = 38\nJumlah tidak sama."
        },
        {
          "teks": "840 ÷ 21 sama dengan 1.120 ÷ 32",
          "bobot": 0,
          "pembahasan": "840 ÷ 21 = 40 dan 1.120 ÷ 32 = 35\nJumlah tidak sama."
        },
        {
          "teks": "900 ÷ 25 sama dengan 1.250 ÷ 25",
          "bobot": 0,
          "pembahasan": "900 ÷ 25 = 36 dan 1.250 ÷ 25 = 50\nJumlah tidak sama."
        },
        {
          "teks": "1.120 ÷ 28 sama dengan 1.440 ÷ 36",
          "bobot": 5,
          "pembahasan": "1.120 ÷ 28 = 40 dan 1.440 ÷ 36 = 40\nJumlah sama.\nJadi, kombinasi yang tepat adalah 1.120 ÷ 28 dan 1.440 ÷ 36."
        },
        {
          "teks": "1.260 ÷ 35 sama dengan 1.500 ÷ 50",
          "bobot": 0,
          "pembahasan": "1.260 ÷ 35 = 36 dan 1.500 ÷ 50 = 30\nJumlah tidak sama."
        }
      ]
    },
    // ----- No. 48 ----- (Part_39 no. 41)
    {
      "soal": "Sebuah toko akan mengemas sejumlah kelereng ke dalam beberapa kantong. Kombinasi yang menghasilkan jumlah kelereng per kantong yang sama adalah ...",
      "opsi": [
        {
          "teks": "864 ÷ 24 sama dengan 980 ÷ 28",
          "bobot": 0,
          "pembahasan": "864 ÷ 24 = 36 dan 980 ÷ 28 = 35\nJumlah tidak sama."
        },
        {
          "teks": "945 ÷ 27 sama dengan 1.152 ÷ 32",
          "bobot": 0,
          "pembahasan": "945 ÷ 27 = 35 dan 1.152 ÷ 32 = 36\nJumlah tidak sama."
        },
        {
          "teks": "1.120 ÷ 28 sama dengan 1.350 ÷ 30",
          "bobot": 0,
          "pembahasan": "1.120 ÷ 28 = 40 dan 1.350 ÷ 30 = 45\nJumlah tidak sama."
        },
        {
          "teks": "1.260 ÷ 28 sama dengan 1.710 ÷ 38",
          "bobot": 5,
          "pembahasan": "1.260 ÷ 28 = 45 dan 1.710 ÷ 38 = 45\nJumlah sama.\nJadi, kombinasi yang tepat adalah 1.260 ÷ 28 dan 1.710 ÷ 38."
        },
        {
          "teks": "1.500 ÷ 30 sama dengan 1.764 ÷ 36",
          "bobot": 0,
          "pembahasan": "1.500 ÷ 30 = 50 dan 1.764 ÷ 36 = 49\nJumlah tidak sama."
        }
      ]
    },
    // ----- No. 49 ----- (Part_39 no. 42)
    {
      "soal": "Perhatikan tabel berikut![tabel:Urutan ke-|Nilai//1|0//2|3//9|24//18|?//25|72]Jika perubahan nilai mengikuti pola yang sama, nilai pada urutan ke-18 adalah ...",
      "opsi": [
        {
          "teks": "23",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "29",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "30",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "31",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "51",
          "bobot": 5,
          "pembahasan": "Perhatikan hubungan antara urutan dan nilainya.\n• Urutan ke-1 → 3(1) − 3 = 0\n• Urutan ke-2 → 3(2) − 3 = 3\n• Urutan ke-9 → 3(9) − 3 = 24\n• Urutan ke-25 → 3(25) − 3 = 72\nMaka, pola yang digunakan adalah\nNilai = 3 × urutan − 3\nUntuk urutan ke-18 → 3(18) − 3 = 54 − 3 = 51\nJadi, nilai pada urutan ke-18 adalah 51."
        }
      ]
    },
    // ----- No. 50 ----- (Part_39 no. 43)
    {
      "soal": "Diberikan suatu barisan bilangan dengan pola yang tetap dan berlanjut. Beberapa suku pada barisan tersebut diketahui sebagai berikut.[tabel:Suku ke-n|Nilai//4|12//5|22//6|35]Nilai suku ke-10 adalah ...",
      "opsi": [
        {
          "teks": "117",
          "bobot": 5,
          "pembahasan": "Diketahui:\nU4 = 12\nU5 = 22\nU6 = 35\n[gambar:gambar/no50_pembahasan1]\nJadi, nilai suku ke-10 adalah 117."
        },
        {
          "teks": "122",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "127",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "135",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "142",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 51 ----- (Part_39 no. 44)
    {
      "soal": "Tentukan nilai x![tabel0:2|−3|0//6|9|8//4|3|x]",
      "opsi": [
        {
          "teks": "−8",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "−4",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "0",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "4",
          "bobot": 5,
          "pembahasan": "Perhatikan bilangan pada tabel. Bilangan tersebut memiliki pola sebagai berikut.\n[gambar:gambar/no51_pembahasan1]\nMaka, diperoleh nilai x = 4."
        },
        {
          "teks": "6",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 52 ----- (Part_39 no. 45)
    {
      "soal": "Diketahui bahwa variabel x dan y merupakan bilangan real yang memenuhi persamaan x + y = 7. Berapakah nilai 2x + y?\nPilihlah informasi yang cukup untuk menjawab pertanyaan tersebut!\n(1) Diketahui x − y = 1.\n(2) Diketahui 2x − y = 5.",
      "opsi": [
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) saja tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Dua pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Salah satu pernyataan SAJA cukup untuk menjawab pertanyaan.",
          "bobot": 5,
          "pembahasan": "Nilai yang ditanyakan: 2x + y\nDiketahui: x dan y bilangan real dengan x + y = 7.\n\nPernyataan (1): x − y = 1\nJumlahkan kedua persamaan:\n(x + y) + (x − y) = 7 + 1\n2x = 8\nx = 4\nSubstitusikan x = 4:\n4 − y = 1\ny = 3\nMaka, 2x + y = 8 + 3 = 11.\nPernyataan (1) saja cukup.\n\nPernyataan (2): 2x − y = 5\nJumlahkan kedua persamaan:\n(x + y) + (2x − y) = 7 + 5\n3x = 12\nx = 4\nSubstitusikan x = 4:\n4 + y = 7\ny = 3\nMaka, 2x + y = 2(4) + 3 = 11.\nPernyataan (2) saja cukup.\n\nJadi, salah satu pernyataan saja cukup untuk menjawab pertanyaan."
        },
        {
          "teks": "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 53 ----- (Part_39 no. 46)
    {
      "soal": "Variabel x dan y merupakan bilangan real yang memenuhi persamaan 2x + 3y = 12. Berapakah nilai x + y?\nPilihlah informasi yang cukup untuk menjawab pertanyaan tersebut!\n(1) 4x + 6y = 24\n(2) x = 6 − (3/2)y",
      "opsi": [
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) saja tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Dua pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Salah satu pernyataan SAJA cukup untuk menjawab pertanyaan.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.",
          "bobot": 5,
          "pembahasan": "Nilai yang ditanyakan: x + y\n\nPernyataan (1): 4x + 6y = 24\nJika dibagi 2, hasilnya 2x + 3y = 12. Pernyataan ini sama persis dengan persamaan awal sehingga nilai x + y tidak dapat ditentukan.\nPernyataan (1) saja tidak cukup.\n\nPernyataan (2): x = 6 − (3/2)y\nx + (3/2)y = 6\nJika dikali 2, hasilnya 2x + 3y = 12. Pernyataan ini juga hanya menyatakan kembali persamaan awal.\nPernyataan (2) saja tidak cukup.\n\nKedua pernyataan bersama-sama tetap hanya memberikan satu persamaan yang sama, yaitu 2x + 3y = 12.\nJadi, kedua pernyataan bersama-sama tidak cukup untuk menjawab pertanyaan."
        }
      ]
    },
    // ----- No. 54 ----- (Part_39 no. 47)
    {
      "soal": "Sebuah perusahaan travel menggunakan dua jenis kendaraan untuk mengangkut penumpang, yaitu minibus dan van.[tabel:Jenis Kendaraan|Kapasitas per Kendaraan|Jumlah kendaraan//Minibus|18 penumpang|x//Van|12 penumpang|y]Diketahui jumlah minibus yang digunakan adalah 3 kali jumlah van. Berapa jumlah maksimum penumpang yang dapat diangkut seluruh kendaraan tersebut?\nPilihlah informasi yang cukup untuk menjawab pertanyaan tersebut.\n(1) Jumlah seluruh kendaraan yang digunakan adalah 32 unit.\n(2) Jumlah minibus yang digunakan lebih dari 20 unit.",
      "opsi": [
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) saja tidak cukup.",
          "bobot": 5,
          "pembahasan": "[tabel:Jenis Kendaraan|Kapasitas per Kendaraan|Jumlah kendaraan//Minibus|18 penumpang|x//Van|12 penumpang|y]Misal:\n- x : Jumlah minibus yang terjual\n- y : Jumlah van yang terjual\nDiketahui:\n- Jumlah minibus yang digunakan adalah 3 kali jumlah van, x = 3y\n- Jumlah maksimum penumpang: 18x + 12y\nPernyataan (1): Jumlah seluruh kendaraan yang digunakan adalah 32 unit.\nx + y = 32 → x = 3y\n3y + y = 32\n4y = 32\ny = 8\nSehingga:\nx + y = 32\nx + 8 = 32\nx = 32 − 8\nx = 24\nJumlah maksimum penumpang:\n18x + 12y = 18(24) + 12(8)\n= 432 + 96\n= 528 penumpang\nJadi, Pernyataan (1) SAJA cukup untuk menjawab pertanyaan.\nPernyataan (2): Jumlah minibus yang digunakan lebih dari 20 unit.\nx > 20\nInformasi tersebut hanya menunjukkan bahwa jumlah minibus lebih dari 20 unit, tetapi tidak memberikan nilai pasti x.\nMisalnya:\nx = 21 dan y = 7\natau\nx = 24 dan y = 8\nKeduanya memenuhi x = 3y, tetapi menghasilkan jumlah penumpang yang berbeda.\nJadi, Pernyataan (2) SAJA tidak cukup untuk menjawab pertanyaan."
        },
        {
          "teks": "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Dua pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Salah satu pernyataan SAJA cukup untuk menjawab pertanyaan.",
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
    // ----- No. 55 ----- (Part_39 no. 48)
    {
      "soal": "Sebuah percetakan menggunakan dua sistem produksi, yaitu produksi reguler dan produksi ekspres, untuk menyelesaikan pesanan yang berbeda. Data penggunaan mesin ditunjukkan pada tabel berikut.[tabel:Sistem Produksi|Jumlah Mesin|Waktu Penyelesaian//Produksi Reguler|6 mesin|18 jam//Produksi Ekspres|m mesin|t jam]Apakah sistem produksi ekspres dapat menyelesaikan pesanan dalam waktu maksimal 9 jam?\nPilihlah informasi yang cukup untuk menjawab pertanyaan tersebut!\n(1) Setiap mesin pada kedua sistem memiliki kemampuan produksi yang sama dan sistem produksi ekspres menggunakan 12 mesin.\n(2) Jumlah buku yang harus dicetak oleh sistem produksi reguler dan sistem produksi ekspres sama.",
      "opsi": [
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) saja tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Dua pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
          "bobot": 5,
          "pembahasan": "Pernyataan (1):\nSetiap mesin memiliki kemampuan yang sama dan sistem ekspres menggunakan 12 mesin, tetapi belum diketahui apakah jumlah buku pada sistem ekspres sama dengan jumlah buku pada sistem reguler. Jika jumlah pesanannya berbeda, waktu yang dibutuhkan juga dapat berbeda.\nPernyataan (1) saja tidak cukup.\n\nPernyataan (2):\nJumlah buku yang dicetak kedua sistem sama, tetapi belum diketahui jumlah mesin pada sistem ekspres maupun kemampuan setiap mesinnya.\nPernyataan (2) saja tidak cukup.\n\nKedua pernyataan bersama-sama:\nJumlah buku sama dan kemampuan setiap mesin sama sehingga berlaku perbandingan berbalik nilai.[tabel0:6 mesin|→|18 jam//12 mesin|→|t jam]t = (6 × 18)/12\n= 9 jam\nSistem ekspres memerlukan waktu tepat 9 jam sehingga masih memenuhi batas maksimal.\nJadi, DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup."
        },
        {
          "teks": "Salah satu pernyataan SAJA cukup untuk menjawab pertanyaan.",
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
    // ----- No. 56 ----- (Part_39 no. 49)
    {
      "soal": "Sebuah kolam renang sedang dikosongkan menggunakan beberapa pompa air yang memiliki kemampuan kerja sama. Jika jumlah pompa ditambah 5 pompa, apakah waktu yang diperlukan untuk mengosongkan kolam menjadi kurang dari 6 jam? Pilihlah informasi yang cukup untuk menjawab pertanyaan tersebut!\n(1) 15 pompa dapat mengosongkan kolam dalam waktu 10 jam.\n(2) Volume air yang terdapat di dalam kolam adalah 18.000 liter.",
      "opsi": [
        {
          "teks": "Cukup (1)",
          "bobot": 5,
          "pembahasan": "(1) 15 pompa dapat mengosongkan kolam dalam waktu 10 jam. Informasi (1) memberikan hubungan antara jumlah pompa dan waktu untuk mengosongkan kolam.\nDiketahui:[tabel:Pompa||Waktu//15|→|10 jam//15 + 5 = 20 mesin|→|x jam]Karena semakin banyak pompa, waktu yang dibutuhkan semakin sedikit, maka digunakan perbandingan berbalik nilai.\nx = (15 × 10)/20\nx = 15/2\n= 7 1/2 jam\nKarena 7 1/2 jam > 6 jam, maka waktu yang diperlukan untuk mengosongkan kolam tidak kurang dari 6 jam.\nJadi, pernyataan (1) cukup.\n(2) Volume air yang terdapat di dalam kolam adalah 18.000 liter.\nInformasi (2) hanya menyebutkan volume kolam, tetapi tidak memberikan hubungan antara jumlah pompa dan waktu yang diperlukan untuk mengosongkan kolam, sehingga tidak dapat digunakan untuk menjawab pertanyaan.\nMaka, pernyataan (2) tidak cukup"
        },
        {
          "teks": "Cukup (2)",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Informasi (1) dan (2)",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Menggunakan (1) saja atau (2) saja",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Kedua informasi tidak cukup",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 57 ----- (Part_39 no. 50)
    {
      "soal": "Perhatikan informasi berikut!Perhatikan informasi berikut![tabel:Tim|Jumlah Petugas|Waktu Penyelesaian//Tim Penataan Taman A|6 orang|15 hari//Tim Penataan Taman B|x orang|t hari]Tim Penataan Taman A dan Tim Penataan Taman B mengerjakan bagian taman yang berbeda. Apakah Tim Penataan Taman B dapat menyelesaikan seluruh pekerjaannya dalam waktu maksimal 10 hari? Pilihlah informasi yang cukup untuk menjawab pertanyaan tersebut!\n1. Tim Penataan Taman B terdiri dari 10 petugas dan setiap petugas memiliki kecepatan kerja yang sama dengan petugas pada Tim Penataan Taman A.\n2. Luas taman yang harus ditata oleh Tim Penataan Taman B sama persis dengan luas taman yang ditata oleh Tim Penataan Taman A.",
      "opsi": [
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (2) SAJA cukup untuk menjawab.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab.",
          "bobot": 5,
          "pembahasan": "(1) Tim Penataan Taman B terdiri dari 10 petugas dan setiap petugas memiliki kecepatan kerja yang sama dengan petugas pada Tim Penataan Taman A.\nDiketahui Tim B memiliki 10 petugas dengan kecepatan kerja yang sama. Namun, luas taman yang harus ditata Tim B belum diketahui, sehingga belum dapat ditentukan waktu yang diperlukan.\nPernyataan (1) saja → tidak cukup\n(2) Luas taman yang harus ditata oleh Tim Penataan Taman B sama persis dengan luas taman yang ditata oleh Tim Penataan Taman A.\nDiketahui luas taman yang ditangani kedua tim sama. Namun, jumlah petugas dan kecepatan kerja Tim B belum diketahui, sehingga waktu penyelesaiannya belum dapat ditentukan.\nPernyataan (2) saja → tidak cukup.\nPernyataan (1) dan (2) bersama-sama → cukup.\nDiketahui:[tabel:Tim|Jumlah Petugas|Waktu Penyelesaian//Tim Penataan Taman A|6 orang|15 hari//Tim Penataan Taman B|x = 10 orang|t hari]Kecepatan setiap petugas sama.\nLuas taman yang ditangani kedua tim sama.\nMaka,\nx = (6 × 15)/10\nx = 18/2\n= 9 hari\nKarena 9 hari ≤ 10 hari, maka Tim Penataan Taman B dapat menyelesaikan pekerjaannya dalam waktu maksimal 10 hari. Jadi, dua pernyataan bersama-sama cukup untuk menjawab."
        },
        {
          "teks": "Pernyataan (1) SAJA cukup atau (2) SAJA cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (1) DAN (2) bersama-sama TIDAK cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 58 ----- (Part_39 no. 51)
    {
      "soal": "Perhatikan pembagian anggaran kegiatan berikut![tabel:Kegiatan|Anggaran//Dekorasi|Rp A//Konsumsi|Rp B]Berapakah jumlah seluruh anggaran Dekorasi dan Konsumsi?\nPilihlah informasi yang cukup untuk menjawab pertanyaan tersebut!\n(1) Anggaran Dekorasi adalah Rp2.400.000,00.\n(2) Anggaran Konsumsi adalah Rp3.000.000,00 dan jumlah tersebut 25% lebih besar daripada anggaran Dekorasi.",
      "opsi": [
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) saja tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup.",
          "bobot": 5,
          "pembahasan": "Pernyataan (1):\nHanya anggaran Dekorasi yang diketahui, sedangkan anggaran Konsumsi belum diketahui.\nPernyataan (1) saja tidak cukup.\n\nPernyataan (2):\n3.000.000 = 125% × Dekorasi\nDekorasi = (3.000.000 × 100)/125\nDekorasi = 2.400.000\nJumlah seluruh anggaran = 2.400.000 + 3.000.000 = Rp5.400.000,00\nPernyataan (2) saja cukup.\n\nJadi, pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup."
        },
        {
          "teks": "Dua pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (1) SAJA cukup atau pernyataan (2) SAJA cukup.",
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
    // ----- No. 59 ----- (Part_39 no. 52)
    {
      "soal": "Sebuah percetakan mendapat tugas untuk menyelesaikan pencetakan sejumlah buku dalam waktu tertentu.\nPekerjaan tersebut dapat dikerjakan oleh dua tim dengan informasi sebagai berikut.[tabel:Tim|Jumlah Pekerja|Waktu Penyelesaian//Tim A|6 orang|20 hari//Tim B|n orang|x hari]Apakah Tim B dapat menyelesaikan pekerjaan tersebut dalam waktu paling lama 12 hari?\nPilihlah informasi yang cukup untuk menjawab pertanyaan tersebut!\nPernyataan (1):\nSetiap pekerja memiliki kecepatan kerja yang sama dan Tim B terdiri atas 10 orang.\nPernyataan (2):\nJumlah buku yang harus dicetak oleh Tim A dan Tim B sama.",
      "opsi": [
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) saja tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Dua pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
          "bobot": 5,
          "pembahasan": "Yang ditanyakan: Apakah Tim B dapat menyelesaikan pekerjaan tersebut dalam waktu paling lama 12 hari?\nPernyataan (1): Setiap pekerja memiliki kecepatan kerja yang sama, dan Tim B terdiri atas 10 orang.\nDari pernyataan tersebut belum diketahui apakah target yang dihasilkan sama atau tidak, karena kecepatan kerja yang sama jika jumlah anggota tim atau waktunya yang berbeda, belum tentu menghasilkan jumlah produksi sama.\nPernyataan (1) tidak cukup\nPernyataan (2): Jumlah buku yang harus dicetak oleh Tim A dan Tim B sama.\nNamun, belum diketahui jumlah pekerja Tim B dan kecepatan kerja setiap pekerjanya.\nSehingga, waktu yang diperlukan Tim B belum dapat ditentukan.\nBelum bisa menjawab pertanyaan, maka Pernyataan (2) saja tidak cukup.\nPernyataan (1) dan (2)\nDiketahui,\n• Tim A = 6 pekerja\n• Waktu pengerjaan = 20 hari\n• Tim B = 10 pekerja\n• Kecepatan setiap pekerja sama\n• Jumlah buku yang harus dicetak oleh Tim A dan Tim B sama.\nUntuk menyelesaikannya dapat kita gunakan perbandingan berbalik nilai.\n[gambar:gambar/no59_pembahasan1]\n6/10 = x/20\nx = (20 × 6)/10\nx = 120/10\nx = 12 hari\nPertanyaannya adalah apakah pekerjaan dapat diselesaikan dalam paling lama 12 hari.\nKarena 12 ≤ 12, maka jawabannya iya.\nPernyataan (1) & (2) bersama-sama cukup."
        },
        {
          "teks": "Pernyataan (1) SAJA cukup atau (2) SAJA cukup.",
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
    // ----- No. 60 ----- (Part_39 no. 53)
    {
      "soal": "Sebuah HP memiliki persentase baterai sebesar 10%. Setelah diisi daya hingga baterai mencapai 30%, HP tersebut mampu digunakan untuk mengunduh data sebesar 1.500 MB.\nJika banyak data yang dapat diunduh dianggap berbanding lurus dengan kenaikan persentase baterai, berapakah banyak data yang dapat diunduh ketika persentase baterai HP dinaikkan dari 10% hingga 70%?",
      "opsi": [
        {
          "teks": "3.000 MB",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "4.500 MB",
          "bobot": 5,
          "pembahasan": "Kenaikan baterai dari 10% menjadi 30%:\n30% − 10% = 20%\nKenaikan sebesar 20% mampu digunakan untuk mengunduh data sebesar 1.500 MB.\nKenaikan baterai dari 10% menjadi 70%:\n70% − 10% = 60%\nGunakan perbandingan senilai.[tabel0:20%|→|1.500 MB//60%|→|x]20/60 = 1.500/x\n1/3 = 1.500/x\nx = 3 × 1.500\n= 4.500 MB\nJadi, data yang dapat diunduh adalah 4.500 MB."
        },
        {
          "teks": "5.000 MB",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "5.500 MB",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "6.000 MB",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 61 ----- (Part_39 no. 54)
    {
      "soal": "Sebanyak 480 pegawai sebuah perusahaan akan mengikuti kegiatan pelatihan di luar kota. Untuk menuju lokasi kegiatan, perusahaan menyediakan tiga jenis bus dengan kapasitas sebagai berikut.[tabel:Jenis Bus|Kapasitas//Bus A|40 orang//Bus B|60 orang//Bus C|80 orang]Ketentuannya sebagai berikut.\n(1) Seluruh pegawai harus dapat terangkut.\n(2) Jumlah kursi kosong dari seluruh bus yang digunakan tidak boleh lebih dari 20 kursi.\nKombinasi bus yang memenuhi ketentuan tersebut adalah ...",
      "opsi": [
        {
          "teks": "2 Bus A dan 3 Bus C",
          "bobot": 0,
          "pembahasan": "2(40) + 3(80) = 320\nKapasitas tidak cukup untuk 480 pegawai."
        },
        {
          "teks": "5 Bus B dan 3 Bus C",
          "bobot": 0,
          "pembahasan": "5(60) + 3(80) = 300 + 240 = 540\nKursi kosong: 540 − 480 = 60 kursi.\nKarena 60 > 20, pilihan ini tidak memenuhi ketentuan."
        },
        {
          "teks": "3 Bus A, 2 Bus B, dan 3 Bus C",
          "bobot": 5,
          "pembahasan": "3(40) + 2(60) + 3(80) = 120 + 120 + 240 = 480\nSeluruh pegawai dapat terangkut dan tidak ada kursi kosong.\nJadi, kombinasi bus yang memenuhi seluruh ketentuan adalah 3 Bus A, 2 Bus B, dan 3 Bus C."
        },
        {
          "teks": "2 Bus A, 2 Bus B, dan 3 Bus C",
          "bobot": 0,
          "pembahasan": "2(40) + 2(60) + 3(80) = 80 + 120 + 240 = 440\nKapasitas tidak cukup untuk 480 pegawai."
        },
        {
          "teks": "4 Bus A, 2 Bus B, dan 2 Bus C",
          "bobot": 0,
          "pembahasan": "4(40) + 2(60) + 2(80) = 160 + 120 + 160 = 440\nKapasitas tidak cukup untuk 480 pegawai."
        }
      ]
    },
    // ----- No. 82 ----- (Part_40 no. 38)
    {
      "soal": "Nilai 287/31 × 73 paling mendekati ....",
      "opsi": [
        {
          "teks": "600",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "700",
          "bobot": 5,
          "pembahasan": "287/31 × 73 = …\nGunakan pendekatan.\nKarena 31 × 9 = 279, maka:\n287/31 ≈ 9\nJadi,\n9 × 73 = 657\nNilai sebenarnya:\n(287/31) × 73 ≈ 675,8\nNilai yang paling mendekati adalah 700."
        },
        {
          "teks": "800",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "900",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "1000",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 83 ----- (Part_40 no. 39)
    {
      "soal": "Sebuah gudang akan membagikan barang secara merata ke dalam sejumlah kotak. Kombinasi pembagian yang menghasilkan jumlah barang per kotak yang sama adalah....",
      "opsi": [
        {
          "teks": "740 ÷ 20 sama dengan 840 ÷ 21",
          "bobot": 0,
          "pembahasan": "740 ÷ 20 = 37 dan 840 ÷ 21 = 40 (tidak sama)"
        },
        {
          "teks": "1.080 ÷ 30 sama dengan 1.260 ÷ 35",
          "bobot": 5,
          "pembahasan": "1.080 ÷ 30 = 36 dan 1.260 ÷ 35 = 36 (sama)\nJadi, kombinasi pembagian yang tepat adalah 1.080 ÷ 30 sama dengan 1.260 ÷ 35."
        },
        {
          "teks": "980 ÷ 28 sama dengan 1.200 ÷ 30",
          "bobot": 0,
          "pembahasan": "980 ÷ 28 = 35 dan 1.200 ÷ 30 = 40 (tidak sama)"
        },
        {
          "teks": "920 ÷ 23 sama dengan 1.100 ÷ 25",
          "bobot": 0,
          "pembahasan": "920 ÷ 23 = 40 dan 1.100 ÷ 25 = 44 (tidak sama)"
        },
        {
          "teks": "1.240 ÷ 40 sama dengan 1.400 ÷ 35",
          "bobot": 0,
          "pembahasan": "1.240 ÷ 40 = 31 dan 1.400 ÷ 35 = 40 (tidak sama)"
        }
      ]
    },
    // ----- No. 84 ----- (Part_40 no. 40)
    {
      "soal": "Panitia lomba berhitung menyiapkan kartu tantangan yang masing-masing memuat operasi perkalian atau pembagian. Pasangan kartu yang menghasilkan nilai yang sama adalah....",
      "opsi": [
        {
          "teks": "18 × 40 sama dengan 20 × 35",
          "bobot": 0,
          "pembahasan": "18 × 40 = 720 dan 20 × 35 = 700 (hasil tidak sama)."
        },
        {
          "teks": "900 ÷ 25 sama dengan 1.080 ÷ 24",
          "bobot": 0,
          "pembahasan": "900 ÷ 25 = 36 dan 1.080 ÷ 24 = 45 (hasil tidak sama)."
        },
        {
          "teks": "24 × 35 sama dengan 21 × 40",
          "bobot": 5,
          "pembahasan": "24 × 35 = 840 dan 21 × 40 = 840 (hasil sama).\nJadi, pasangan kartu yang tepat adalah 24 × 35 sama dengan 21 × 40."
        },
        {
          "teks": "1.050 ÷ 30 sama dengan 1.260 ÷ 35",
          "bobot": 0,
          "pembahasan": "1.050 ÷ 30 = 35 dan 1.260 ÷ 35 = 36 (hasil tidak sama)."
        },
        {
          "teks": "8 × 5 sama dengan 1.200 ÷ 25",
          "bobot": 0,
          "pembahasan": "8 × 5 = 40 dan 1.200 ÷ 25 = 48 (hasil tidak sama)."
        }
      ]
    },
    // ----- No. 85 ----- (Part_40 no. 41)
    {
      "soal": "Tentukan operasi bilangan yang hasilnya sama dengan 28 × 125.",
      "opsi": [
        {
          "teks": "20 × 160",
          "bobot": 0,
          "pembahasan": "28 × 125 = 3.500\n20 × 160 = 3.200 (tidak sama)"
        },
        {
          "teks": "24 × 150",
          "bobot": 0,
          "pembahasan": "28 × 125 = 3.500\n24 × 150 = 3.600 (tidak sama)"
        },
        {
          "teks": "25 × 140",
          "bobot": 5,
          "pembahasan": "28 × 125 = 3.500\n25 × 140 = 3.500 (sama)\nJadi, operasi yang tepat adalah 25 × 140."
        },
        {
          "teks": "30 × 130",
          "bobot": 0,
          "pembahasan": "28 × 125 = 3.500\n30 × 130 = 3.900 (tidak sama)"
        },
        {
          "teks": "35 × 110",
          "bobot": 0,
          "pembahasan": "28 × 125 = 3.500\n35 × 110 = 3.850 (tidak sama)"
        }
      ]
    },
    // ----- No. 86 ----- (Part_40 no. 42)
    {
      "soal": "Berapakah nilai x?\n(1) x² = 49\n(2) x merupakan faktor prima dari 21 yang lebih besar dari 5",
      "opsi": [
        {
          "teks": "Pernyataan (1) SAJA cukup, tetapi pernyataan (2) saja tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (2) SAJA cukup, tetapi pernyataan (1) saja tidak cukup.",
          "bobot": 5,
          "pembahasan": "Pernyataan (1):\nx² = 49\nx = ±√49\nx = 7 atau x = −7\nTerdapat dua kemungkinan nilai x, sehingga pernyataan (1) saja tidak cukup.\nPernyataan (2):\nFaktor prima dari 21 adalah: 3 dan 7\nKarena x merupakan faktor prima yang lebih besar dari 5, maka x = 7\nNilai x dapat diketahui secara pasti, sehingga pernyataan (2) saja cukup."
        },
        {
          "teks": "Dua pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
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
    // ----- No. 87 ----- (Part_40 no. 43)
    {
      "soal": "Perhatikan tabel berikut.\nKelompok mesin A dan kelompok mesin B digunakan untuk menyelesaikan target pesanan masing-masing.[tabel:Kelompok Mesin|Jumlah Mesin|Waktu Produksi//Kelompok mesin A|6 mesin|18 jam//Kelompok mesin B|x mesin|t jam]Pertanyaan Utama\nJika laju produksi setiap mesin sama, apakah kelompok mesin B dapat menyelesaikan target pesanannya dalam waktu maksimal 9 jam?\nPilihlah informasi yang dapat digunakan untuk menjawab pertanyaan tersebut!\nPernyataan (1)\nKelompok mesin B terdiri dari 12 mesin\nPernyataan (2)\nKelompok mesin B terdiri dari 12 mesin dan target pesanannya sama dengan kelompok mesin A",
      "opsi": [
        {
          "teks": "Pernyataan (1) SAJA cukup, tetapi pernyataan (2) saja tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (2) SAJA cukup, tetapi pernyataan (1) saja tidak cukup.",
          "bobot": 5,
          "pembahasan": "Pernyataan (1):\nKelompok mesin B terdiri dari 12 mesin, tetapi jumlah pesanan tidak diketahui. Oleh karena itu, waktu yang diperlukan untuk menyelesaikan pesanan belum dapat ditentukan.\nJadi, pernyataan (1) saja tidak cukup.\nPernyataan (2):\nKelompok mesin B terdiri dari 12 mesin dan target pesanannya sama dengan kelompok mesin A\nDiketahui:[tabel:Kelompok Mesin|Jumlah Mesin|Waktu Produksi//Kelompok Mesin A|6 mesin|18 jam//Kelompok Mesin B|x = 12 mesin|t jam]Karena target pesanan sama, soal dapat diselesaikan dengan cara perbandingan berbalik nilai.\nt = (6 × 18)/12\nt = 18/2\nt = 9\nKarena 9 ≤ 9, maka kelompok mesin B dapat menyelesaikan pesanan dalam waktu maksimal 9 jam.\nJadi, pernyataan (2) saja cukup."
        },
        {
          "teks": "Dua pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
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
    // ----- No. 88 ----- (Part_40 no. 44)
    {
      "soal": "Diketahui dua bilangan positif A dan B. Tentukan apakah A lebih besar daripada B!\nPernyataan (1): A + B = 420\nPernyataan (2): A − B = 60",
      "opsi": [
        {
          "teks": "Pernyataan (1) SAJA cukup, tetapi pernyataan (2) saja tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (2) SAJA cukup, tetapi pernyataan (1) saja tidak cukup.",
          "bobot": 5,
          "pembahasan": "Diketahui A dan B merupakan bilangan positif.\nPernyataan (1):\nA + B = 420\nInformasi tersebut belum dapat menentukan hubungan A dan B.\nMisalnya: A = 220, B = 200, maka A > B.\nNamun, bisa juga: A = 200, B = 220, maka A < B.\nJadi, pernyataan (1) saja tidak cukup.\nPernyataan (2):\nA − B = 60\nKarena: 60 > 0, maka\nA − B > 0\nA > B\nHubungan A dan B dapat diketahui secara pasti. Jadi, pernyataan (2) saja cukup."
        },
        {
          "teks": "Dua pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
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
    // ----- No. 89 ----- (Part_40 no. 45)
    {
      "soal": "Sebuah pusat percetakan menyediakan dua jenis layanan cetak, yaitu Cetak Reguler dan Cetak Premium.[tabel:Jenis Layanan|Harga per pesanan|Jumlah Pesanan//Cetak Reguler|Rp15.000|x//Cetak Premium|Rp25.000|y]Berapakah total pendapatan pusat percetakan dari kedua jenis layanan tersebut?\nInformasi:\nPusat percetakan hanya menerima pesanan Cetak Reguler dan Cetak Premium.\nPERNYATAAN (1):\nJumlah seluruh pesanan yang diterima adalah 200 pesanan.\nPERNYATAAN (2):\nJumlah pesanan Cetak Reguler adalah 40 pesanan lebih banyak daripada jumlah pesanan Cetak Premium.",
      "opsi": [
        {
          "teks": "Pernyataan (1) SAJA cukup, tetapi pernyataan (2) saja tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (2) SAJA cukup, tetapi pernyataan (1) saja tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Dua pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
          "bobot": 5,
          "pembahasan": "Misalkan:\nJumlah Cetak Reguler = x\nJumlah Cetak Premium = y\nTotal pendapatan: 15.000x + 25.000y\nPernyataan (1):\nJumlah seluruh pesanan adalah 200 pesanan.\nx + y = 200\nJika hanya diketahui:\nx + y = 200\nmaka terdapat banyak kemungkinan nilai x dan y.\nJumlah masing-masing cetak belum diketahui. Karena harga kedua layanan berbeda, total pendapatan belum dapat ditentukan.\nPernyataan (1) SAJA tidak cukup.\nPernyataan (2):\nJumlah Cetak Reguler 40 pesanan lebih banyak daripada Cetak Premium.\nx = y + 40\nJika hanya diketahui:\nx = y + 40\nmaka nilai x dan y masih belum diketahui secara pasti. Informasi ini hanya menunjukkan hubungan antara jumlah Cetak Reguler dan Cetak Premium, tetapi jumlah masing-masing layanan belum dapat ditentukan. Oleh karena itu, total pendapatan juga belum dapat diketahui.\nJadi, pernyataan (2) SAJA tidak cukup.\nPernyataan (1) dan (2) bersama-sama:\nDiketahui:\nx + y = 200\nx = y + 40\nSubstitusi:\n(y + 40) + y = 200\n2y + 40 = 200\n2y = 160\ny = 80\nJadi,\nx = 80 + 40 = 120\nMaka total pendapatan:\n= 15.000(120) + 25.000(80)\n= 1.800.000 + 2.000.000\n= 3.800.000\nJadi, dua pernyataan bersama-sama cukup, tetapi masing-masing pernyataan saja tidak cukup."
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
    // ----- No. 90 ----- (Part_40 no. 46)
    {
      "soal": "Sebuah pusat workshop menyediakan dua jenis layanan, yaitu Workshop Offline dan Akses Streaming. Setiap tiket hanya berlaku untuk satu peserta. Perhatikan tabel berikut.[tabel:Jenis Peserta|Harga/Tiket|Jumlah Tiket Terjual//Workshop Offline|Rp150.000|m//Akses Streaming|Rp75.000|n]PERTANYAAN:\nBerapakah total pendapatan yang diperoleh dari pendaftaran seluruh peserta workshop?\nPilihlah informasi yang dapat digunakan untuk menjawab pertanyaan tersebut!\n(1) Jumlah peserta workshop offline dan akses streaming adalah 180 peserta.\n(2) Jumlah peserta akses streaming 60 peserta lebih banyak daripada peserta workshop offline.",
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
          "pembahasan": "Diketahui:\nTotal pendapatan: 150.000m + 75.000n\nPernyataan (1):\nJumlah peserta workshop offline dan akses streaming adalah 180 peserta.\nm + n = 180\nPernyataan ini belum cukup karena terdapat banyak kemungkinan nilai m dan n.\nPernyataan (1) SAJA tidak cukup.\nPernyataan (2):\nJumlah peserta akses streaming 60 peserta lebih banyak daripada peserta workshop offline.\nn = m + 60\nPernyataan ini juga belum cukup karena nilai m dan n belum diketahui secara pasti.\nPernyataan (2) SAJA tidak cukup.\nPernyataan (1) dan (2) bersama-sama:\nDiketahui:\nm + n = 180\nn = m + 60\nSubstitusi:\nm + (m + 60) = 180\n2m + 60 = 180\n2m = 120\nm = 60\nMaka:\nn = m + 60\nn = 60 + 60 = 120\nPendapatan total:\n= (150.000)(60) + (75.000)(120)\n= 9.000.000 + 9.000.000\n= 18.000.000\nJadi, kedua pernyataan bersama-sama cukup untuk menentukan total pendapatan."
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
    // ----- No. 91 ----- (Part_40 no. 47)
    {
      "soal": "Sebuah aula berbentuk persegi akan dipasangi keramik. Berapakah luas lantai aula tersebut?\n(1) Panjang salah satu sisi aula adalah 15 meter.\n(2) Lebar aula tersebut adalah 15 meter.\nPilihlah informasi yang dapat digunakan untuk menjawab pertanyaan!",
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
          "pembahasan": "Diketahui aula berbentuk persegi. Luas persegi dapat dihitung dengan rumus\nL = s × s\ndengan s adalah panjang sisi persegi.\nPernyataan (1):\nPanjang salah satu sisi aula adalah 15 meter\ns = 15\nMaka luas aula:\nL = s × s\nL = 15 × 15\nL = 225 m²\nPernyataan (1) SAJA cukup.\nPernyataan (2):\nLebar aula tersebut adalah 15 meter\nPada bangun persegi, seluruh sisinya memiliki panjang yang sama, sehingga\ns = 15\nMaka luas aula:\nL = s × s\nL = 15 × 15\nL = 225 m²\nPernyataan (2) SAJA cukup."
        },
        {
          "teks": "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 92 ----- (Part_40 no. 48)
    {
      "soal": "Perhatikan tabel berikut![tabel:Jenis|Waktu|Kecepatan//Mobil X|p|70 km/jam//Mobil Y|q|50 km/jam]Berapa jarak yang ditempuh oleh Mobil Y?\nPilihlah informasi yang dapat digunakan untuk menjawab pertanyaan!\n(1) Mobil Y menempuh jarak yang sama dengan Mobil X.\n(2) Mobil Y menempuh perjalanan selama 5 jam.",
      "opsi": [
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab, tetapi pernyataan (2) saja tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (2) SAJA cukup untuk menjawab, tetapi pernyataan (1) saja tidak cukup.",
          "bobot": 5,
          "pembahasan": "Jarak tempuh diperoleh dengan mengalikan kecepatan dan waktu:\ns = v × t\nPernyataan (1): Mobil Y menempuh jarak yang sama dengan Mobil X.\ns_X = 70 × p\nKarena p tidak diketahui, jarak Mobil X juga belum dapat diketahui secara numerik. Maka, pernyataan (1) SAJA tidak cukup untuk menjawab pertanyaan.\nPernyataan (2): Mobil Y menempuh perjalanan selama 5 jam.\ns_Y = 50 × 5 = 250 km\nJadi, pernyataan (2) SAJA cukup."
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
    // ----- No. 93 ----- (Part_40 no. 49)
    {
      "soal": "Berapa mililiter sirup yang diperlukan?\nPilihlah informasi yang dapat digunakan untuk menjawab pertanyaan!\n(1) Air yang digunakan untuk membuat minuman sebanyak 300 mL.\n(2) Air yang digunakan sebanyak 300 mL, sedangkan sirup yang digunakan 30% lebih banyak daripada air.",
      "opsi": [
        {
          "teks": "Cukup (1)",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Cukup (2)",
          "bobot": 5,
          "pembahasan": "Pernyataan (1): Air yang digunakan = 300 mL.\nInformasi ini hanya memberi tahu banyak air yang digunakan, tetapi belum menunjukkan hubungan antara banyak air dan sirup.\nJadi, Pernyataan (1) saja tidak cukup.\nPernyataan (2): Air yang digunakan = 300 mL.\nSirup yang digunakan 30% lebih banyak daripada air.\nSirup = Air + 30% × Air = 300 + 30/100 × 300 = 300 + 90 = 390 mL\nJadi, banyak sirup yang diperlukan adalah 390 mL.\nDengan demikian, pernyataan (2) saja cukup."
        },
        {
          "teks": "Informasi (1) dan (2)",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Menggunakan (1) saja atau (2) saja",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Kedua informasi tidak cukup",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 94 ----- (Part_40 no. 50)
    {
      "soal": "Perhatikan tabel berikut![tabel:Urutan Ke-|Nilai//22|99//23|88//24|77//25|66//...|...]Jika pada bilangan tersebut berlanjut dengan aturan yang sama, nilai pada urutan ke-41 adalah ...",
      "opsi": [
        {
          "teks": "−88",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "−99",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "−110",
          "bobot": 5,
          "pembahasan": "Amati nilai-nilai pada tabel. Setiap kenaikan satu urutan, nilainya berkurang 11, yaitu:\n88 − 99 = −11, 77 − 88 = −11, 66 − 77 = −11\nKarena selisih antarsuku tetap, barisan tersebut merupakan barisan aritmetika dengan beda b = −11.\nRumus suku ke-n adalah: Un = a + (n − 1)b\nTentukan suku pertama:\nU22 = a + (21)b\n99 = a + 21(−11)\n99 = a − 231\na = 99 + 231\na = 330\nSelanjutnya, tentukan suku ke-41:\nU41 = a + (40)b\n= 330 + 40(−11)\n= 330 − 440\n= −110"
        },
        {
          "teks": "−121",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "−132",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 95 ----- (Part_40 no. 51)
    {
      "soal": "Perhatikan tabel berikut.[tabel:Suku ke-|Nilai//1|15//2|21//3|27//4|?//5|39//6|?//7|51]Selisih nilai pada suku ke-6 dan suku ke-4 adalah...",
      "opsi": [
        {
          "teks": "3",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "6",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "9",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "12",
          "bobot": 5,
          "pembahasan": "Perhatikan pola bilangannya: 15, 21, 27, ?, 39, ?, 51\nBeda antarsuku: 21 − 15 = 6, berarti polanya bertambah 6 setiap suku.\nMaka:\nU4 = 27 + 6 = 33\nU6 = 39 + 6 = 45\nU6 − U4 = 45 − 33 = 12"
        },
        {
          "teks": "18",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 96 ----- (Part_40 no. 52)
    {
      "soal": "Diketahui:[tabel0:5|9//36|20]Kotak soal:[tabel0:12|7//?|48]\nBilangan yang tepat untuk mengganti tanda tanya adalah …",
      "opsi": [
        {
          "teks": "20",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "28",
          "bobot": 5,
          "pembahasan": "Perhatikan kotak pertama:\n[gambar:gambar/no96_pembahasan1]\nNilai yang dilingkari biru diperoleh dari bilangan yang terletak di diagonal bilangan tersebut yang dikalikan 4.\n36 = 9 × 4 dan 20 = 5 × 4.\n[gambar:gambar/no96_pembahasan2]\nPola yang sama berlaku pada kotak soal: 48 = 12 × 4.\nMaka, bilangan yang tepat untuk melengkapi kotak soal adalah: ? = 7 × 4 = 28."
        },
        {
          "teks": "30",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "38",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "40",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 115 ----- (Part_41 no. 37)
    {
      "soal": "Estimasi terdekat dari hasil perhitungan (557 × 66)/31 berada pada nilai ...",
      "opsi": [
        {
          "teks": "800",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "1000",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "1200",
          "bobot": 5,
          "pembahasan": "(557 × 66)/31\nPakai pendekatan:\nKarena: 31 × 18 = 558\nmaka:\n557/31 ≈ 18\nJadi, 18 × 66 = 1.188\nNilai sekitar:\n(557 × 66)/31 ≈ 18 × 66 = 1.188\nNilai yang paling mendekati adalah 1.200."
        },
        {
          "teks": "1400",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "1600",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 116 ----- (Part_41 no. 38)
    {
      "soal": "Perhatikan tabel berikut.\n[tabel:Suku ke-|Nilai//1|7//3|15//6|27//10|43//15|63//21|87//28|115//36|?]\nNilai suku ke-36 adalah ...",
      "opsi": [
        {
          "teks": "114",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "144",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "147",
          "bobot": 5,
          "pembahasan": "Lihat pola pada kolom nilai:\nSuku ke-1 → 4(1) + 3 = 7\nSuku ke-3 → 4(3) + 3 = 15\nSuku ke-6 → 4(6) + 3 = 27\nSuku ke-10 → 4(10) + 3 = 43\nSuku ke-15 → 4(15) + 3 = 63\nJadi polanya adalah\nUₙ = 4n + 3\nMaka untuk suku ke-36:\nU₃₆ = 4(36) + 3 = 144 + 3 = 147"
        },
        {
          "teks": "150",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "153",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 117 ----- (Part_41 no. 39)
    {
      "soal": "Perhatikan pola bilangan pada tabel di bawah ini!\n[tabel:Kolom A|Kolom B//3|18//4|28//6|54//8|88//10|?]\nNilai yang tepat untuk mengisi tanda tanya (?) adalah ...",
      "opsi": [
        {
          "teks": "110",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "120",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "130",
          "bobot": 5,
          "pembahasan": "Nilai pada Kolom B diperoleh dengan menguadratkan nilai pada Kolom A, kemudian menambahkannya dengan tiga kali nilai pada Kolom A.\nB = A² + 3A\n[tabel:Kolom A|Kolom B|Pola//3|18|3² + 3(3) = 18//4|28|4² + 3(4) = 28//6|54|6² + 3(6) = 54//8|88|8² + 3(8) = 88//10|?|10² + 3(10) = 130]\nMaka, nilai yang tepat untuk mengisi tanda tanya (?) adalah 130."
        },
        {
          "teks": "140",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "150",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 118 ----- (Part_41 no. 40)
    {
      "soal": "Perhatikan pola bilangan pada tabel berikut!\n[tabel0:3|7|x//10|4|104//5|6|31]\nNilai x yang tepat adalah ....",
      "opsi": [
        {
          "teks": "15",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "16",
          "bobot": 5,
          "pembahasan": "Amati pola pada setiap baris. Angka pada kolom ketiga diperoleh dari:\n(angka pertama)² + angka kedua\n[gambar:gambar/no118_pembahasan1]\nMaka pada baris pertama: 3² + 7 = 9 + 7 = 16\nJadi x = 16"
        },
        {
          "teks": "17",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "18",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "19",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 119 ----- (Part_41 no. 41)
    {
      "soal": "Petugas perpustakaan menata beberapa koleksi buku ke dalam rak secara merata. Pasangan pembagian yang menghasilkan jumlah buku pada setiap rak yang sama adalah ....",
      "opsi": [
        {
          "teks": "1.240 ÷ 31 sama dengan 1.470 ÷ 35",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "1.080 ÷ 24 sama dengan 1.260 ÷ 30",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "1.440 ÷ 36 sama dengan 1.720 ÷ 40",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "1.350 ÷ 30 sama dengan 1.620 ÷ 36",
          "bobot": 5,
          "pembahasan": "Jumlah buku per rak dapat ditentukan dengan membagi jumlah buku dengan jumlah rak. Pilihan yang tepat adalah yang menghasilkan nilai pembagian yang sama.\n• 1.240 ÷ 31 = 40 sedangkan 1.470 ÷ 35 = 42 → tidak sama\n• 1.080 ÷ 24 = 45, sedangkan 1.260 ÷ 30 = 42 → tidak sama\n• 1.440 ÷ 36 = 40, sedangkan 1.720 ÷ 40 = 43 → tidak sama\n• 1.350 ÷ 30 = 45, sedangkan 1.620 ÷ 36 = 45 → sama\n• 1.560 ÷ 40 = 39, sedangkan 1.840 ÷ 46 = 40 → tidak sama"
        },
        {
          "teks": "1.560 ÷ 40 sama dengan 1.840 ÷ 46",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 120 ----- (Part_41 no. 42)
    {
      "soal": "Seorang pedagang menghitung total buah dengan mengalikan jumlah keranjang dan banyaknya buah per keranjang. Pasangan perkalian yang menghasilkan total buah yang sama adalah ....",
      "opsi": [
        {
          "teks": "25 × 32 sama dengan 20 × 42",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "24 × 35 sama dengan 28 × 32",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "32 × 40 sama dengan 35 × 36",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "36 × 45 sama dengan 40 × 42",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "30 × 36 sama dengan 27 × 40",
          "bobot": 5,
          "pembahasan": "Jumlah buah dapat ditentukan dengan mengalikan jumlah keranjang dengan banyaknya buah per keranjang. Pilihan yang tepat adalah pasangan perkalian yang menghasilkan nilai yang sama.\n• 25 × 32 = 800, sedangkan 20 × 42 = 840 → tidak sama\n• 24 × 35 = 840, sedangkan 28 × 32 = 896 → tidak sama\n• 32 × 40 = 1.280, sedangkan 35 × 36 = 1.260 → tidak sama\n• 36 × 45 = 1.620, sedangkan 40 × 42 = 1.680 → tidak sama\n• 30 × 36 = 1.080, sedangkan 27 × 40 = 1.080 → Sama"
        }
      ]
    },
    // ----- No. 121 ----- (Part_41 no. 43)
    {
      "soal": "Dalam proses pengemasan barang, petugas membandingkan beberapa hasil perhitungan. Pasangan operasi yang menghasilkan nilai yang sama adalah ....",
      "opsi": [
        {
          "teks": "720 ÷ 12 sama dengan 15 × 4",
          "bobot": 5,
          "pembahasan": "Hitung masing-masing operasi.\n• 720 ÷ 12 = 60, dan 15 × 4 = 60 → Sama\n• 840 ÷ 14 = 60, sedangkan 12 × 6 = 72 → Tidak sama\n• 960 ÷ 16 = 60, sedangkan 10 × 5 = 50 → Tidak sama\n• 1.050 ÷ 15 = 70, sedangkan 12 × 5 = 60 → Tidak sama\n• 900 ÷ 15 = 60, sedangkan 11 × 5 = 55 → Tidak sama"
        },
        {
          "teks": "840 ÷ 14 sama dengan 12 × 6",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "960 ÷ 16 sama dengan 10 × 5",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "1.050 ÷ 15 sama dengan 12 × 5",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "900 ÷ 15 sama dengan 11 × 5",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 122 ----- (Part_41 no. 44)
    {
      "soal": "Sebuah tangki air mula-mula terisi 20% dari kapasitasnya. Setelah ditambahkan air hingga terisi 50%, volume air yang ditambahkan adalah 1.500 liter. Berapa liter air yang harus ditambahkan jika tangki tersebut ingin diisi dari 20% hingga 80% kapasitasnya?",
      "opsi": [
        {
          "teks": "2.500 liter",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "2.750 liter",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "3.000 liter",
          "bobot": 5,
          "pembahasan": "Diketahui:\n• Dari 20% menjadi 50% berarti bertambah 30%\n• Pertambahan 30% = 1.500 liter\nDitanya: Dari 20% menjadi 80% berarti bertambah:\n80% − 20% = 60%\n[gambar:gambar/no122_pembahasan1]\nUntuk menyelesaikan soal tersebut dapat kita gunakan perbandingan senilai.\n30%/60% = 1.500/x\n1/2 = 1.500/x\nx = 3.000\nJadi, air yang harus ditambahkan adalah 3.000 liter."
        },
        {
          "teks": "3.250 liter",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "3.500 liter",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 123 ----- (Part_41 no. 45)
    {
      "soal": "Sebuah tangki air dilengkapi dengan tiga keran, yaitu Keran A, Keran B, dan Keran C. Keran A dapat mengisi penuh tangki dalam 6 jam, sedangkan Keran B dapat mengisi penuh dalam 15 jam. Sementara itu, Keran C dapat mengosongkan tangki yang penuh dalam 10 jam.\nMula-mula tangki dalam keadaan kosong. Keran A dan B dibuka secara bersamaan selama 2 jam. Setelah itu, Keran C juga dibuka sehingga ketiga keran bekerja secara bersamaan. Berapa total waktu yang diperlukan sejak awal hingga tangki terisi penuh?",
      "opsi": [
        {
          "teks": "5 jam",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "6 jam",
          "bobot": 5,
          "pembahasan": "Kecepatan masing-masing keran\nKeran A: 1/6 tangki/jam\nKeran B: 1/15 tangki/jam\nKeran C: −1/10 tangki/jam\nKarena Keran C mengosongkan tangki, lajunya dianggap negatif.\nSelama 2 jam pertama, Keran A dan B bekerja bersama.\nLaju gabungan A dan B,\n1/6 + 1/15 = 5/30 + 2/30 = 7/30\nDalam 2 jam, bagian tangki yang terisi adalah\n2 × 7/30 = 7/15 bagian\nSisa tangki → 1 − 7/15 = 8/15\nSelanjutnya, ketiga keran bekerja secara bersamaan. Jadi, laju gabungannya adalah\n1/6 + 1/15 − 1/10\n= 5/30 + 2/30 − 3/30\n= 4/30\n= 2/15\nArtinya, dalam 1 jam ketiga keran mengisi 2/15 bagian tangki.\nWaktu untuk mengisi sisa 8/15 bagian:\n(8/15)/(2/15) = 4 jam\nJadi, total waktu yang diperlukan sejak awal hingga tangki terisi penuh adalah 2 + 4 = 6 jam."
        },
        {
          "teks": "7 jam",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "8 jam",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "9 jam",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 124 ----- (Part_41 no. 46)
    {
      "soal": "Dua motor listrik diuji dengan kecepatan dan waktu tempuh tertentu. Perhatikan data pada tabel berikut!\n[tabel:Jenis|Waktu|Kecepatan//Motor Listrik A|t|50 km/jam//Motor Listrik B|5 jam|30 km/jam]\nPertanyaan:\nBerapa jarak yang ditempuh oleh Motor Listrik A?\nPilihlah informasi yang dapat digunakan untuk menjawab pertanyaan tersebut!\n(1) Motor Listrik A menempuh jarak yang sama dengan Motor Listrik B.\n(2) Motor Listrik A mulai melakukan perjalanan pukul 08.00.",
      "opsi": [
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab.",
          "bobot": 5,
          "pembahasan": "Jarak tempuh diperoleh dengan mengalikan kecepatan dan waktu: s = v × t\n(1) Motor Listrik A menempuh jarak yang sama dengan Motor Listrik B.\nsA = sB\nsA = 30 × 5\nsA = 150 km\nJadi, pernyataan (1) SAJA cukup.\n(2) Motor Listrik A mulai melakukan perjalanan pukul 08.00.\nPernyataan (2) tidak cukup karena jam keberangkatan tidak memberi tahu lama perjalanan Motor Listrik A sehingga jarak yang ditempuhnya tidak dapat diketahui.\nJadi, pernyataan (2) SAJA tidak cukup."
        },
        {
          "teks": "Pernyataan (2) SAJA cukup untuk menjawab.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (1) SAJA cukup atau (2) SAJA cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (1) DAN (2) bersama-sama TIDAK cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 125 ----- (Part_41 no. 47)
    {
      "soal": "Berapakah nilai dari x − 3y?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut\n(1) 3x − 9y = 15\n(2) x + y = 4",
      "opsi": [
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
          "bobot": 5,
          "pembahasan": "(1) Diketahui 3x − 9y = 15\nKedua ruas dibagi 3, sehingga diperoleh\n(3x − 9y) ÷ 3 = 15 ÷ 3\nx − 3y = 5\nNilai yang ditanyakan sudah pasti, yaitu 5. Jadi, pernyataan (1) saja cukup.\n(2) Diketahui x + y = 4\nDiperoleh x = 4 − y. Substitusikan ke bentuk yang ditanyakan:\nx − 3y = 4 − y − 3y\n= 4 − 4y\nKarena nilai y belum diketahui, nilai x − 3y belum dapat ditentukan secara pasti. Jadi, pernyataan (2) saja tidak cukup.\nDengan demikian, pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup."
        },
        {
          "teks": "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "DUA pernyataan BERSAMA-SAMA cukup menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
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
    // ----- No. 126 ----- (Part_41 no. 48)
    {
      "soal": "Sebuah instansi sedang menyelesaikan pekerjaan pengarsipan. Dua tim memiliki jumlah petugas dan waktu penyelesaian yang berbeda seperti pada tabel berikut.\n[tabel:Kelompok Kerja|Jumlah Petugas|Waktu Penyelesaian//Tim Digitalisasi Arsip|8 orang|15 hari//Tim Klasifikasi Arsip|n orang|t hari]\nPertanyaan Utama:\nApakah Tim Klasifikasi Arsip dapat menyelesaikan pekerjaan dalam waktu paling lama 11 hari?\nPilihlah informasi yang dapat digunakan untuk menjawab pertanyaan tersebut!\n(1) Tim Klasifikasi Arsip terdiri dari 10 petugas dan setiap petugas memiliki kecepatan kerja yang sama dengan petugas Tim Digitalisasi Arsip.\n(2) Jumlah pekerjaan kedua tim sama.",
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
          "pembahasan": "Diketahui Tim Digitalisasi Arsip terdiri atas 8 petugas dan dapat menyelesaikan pekerjaan dalam 15 hari.\n(1) Tim Klasifikasi Arsip terdiri dari 10 petugas dan setiap petugas memiliki kecepatan kerja yang sama dengan petugas Tim Digitalisasi Arsip.\nNamun, belum diketahui apakah jumlah pekerjaan Tim Klasifikasi Arsip sama dengan jumlah pekerjaan Tim Digitalisasi Arsip. Jika jumlah pekerjaannya berbeda, waktu penyelesaiannya juga dapat berbeda.\nJadi, pernyataan (1) saja tidak cukup.\n(2) Jumlah pekerjaan kedua tim sama.\nJumlah pekerjaan Tim Klasifikasi Arsip sama dengan jumlah pekerjaan Tim Digitalisasi Arsip. Namun, jumlah petugas Tim Klasifikasi Arsip dan kecepatan kerja tiap petugas belum diketahui.\nJadi, pernyataan (2) saja tidak cukup.\nPernyataan (1) dan (2) bersama-sama:\n[tabel:Kelompok Kerja|Jumlah Petugas|Waktu Penyelesaian//Tim Digitalisasi Arsip|8 orang|15 hari//Tim Klasifikasi Arsip|n = 10 orang|t hari]\nJumlah pekerjaan kedua tim sama dan setiap petugas memiliki kecepatan kerja yang sama, sehingga dapat kita selesaikan dengan perbandingan berbalik nilai.\nt = (8 × 15)/10\n= (4 × 15)/5\n= 4 × 3\n= 12 hari\nKarena 12 > 11, maka Tim Klasifikasi Arsip tidak dapat menyelesaikan pekerjaan dalam waktu maksimal 11 hari.\nPernyataan (1) dan (2) bersama-sama cukup untuk menjawab pertanyaan."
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
    // ----- No. 127 ----- (Part_41 no. 49)
    {
      "soal": "Sebuah unit produksi memiliki dua tim perakitan. Tim A terdiri atas 120 pekerja, dengan setiap pekerja mampu merakit 6 unit produk per hari. Sementara itu, Tim B terdiri atas m pekerja, dengan kemampuan setiap pekerja merakit n unit produk per hari.\nBerapakah jumlah produk yang dapat dirakit Tim B setiap hari?\nPilihlah informasi yang dapat digunakan untuk menjawab pertanyaan tersebut!\n(1) Jumlah pekerja Tim A 30 orang lebih banyak daripada jumlah pekerja Tim B.\n(2) Rasio jumlah pekerja Tim A dan Tim B adalah 4 : 3.",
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
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.",
          "bobot": 5,
          "pembahasan": "Diketahui:\n• Tim A terdiri atas 120 pekerja, dengan setiap pekerja mampu merakit 6 unit produk per hari.\n• Tim B terdiri atas m pekerja, dengan kemampuan setiap pekerja merakit n unit produk per hari.\nPernyataan (1):\nJumlah pekerja Tim A 30 orang lebih banyak daripada jumlah pekerja Tim B.\n30 + Tim B = Tim A\nTim B = Tim A − 30\nTim B = 120 − 30\nTim B = 90 orang\nNamun nilai n belum dapat ditentukan karena produktivitas tiap pekerja Tim B belum tentu sama dengan Tim A.\nPernyataan (1) saja tidak cukup.\nPernyataan (2):\nRasio jumlah pekerja Tim A dan Tim B adalah 4 : 3\n120 : m = 4 : 3\n120/m = 4/3\n4m = 120 × 3\n4m = 360\nm = 360/4\nm = 90\nNamun nilai n belum dapat ditentukan karena produktivitas tiap pekerja Tim B belum tentu sama dengan Tim A.\nPernyataan (2) saja tidak cukup.\nKedua pernyataan bersama-sama hanya memberikan nilai m, tetapi tidak ada informasi lain untuk menentukan nilai n.\nPernyataan (1) dan (2) tidak cukup."
        }
      ]
    },
    // ----- No. 128 ----- (Part_41 no. 50)
    {
      "soal": "Sebuah pusat digitalisasi arsip menggunakan sejumlah mesin pemindai dengan kemampuan kerja yang sama untuk mengubah dokumen fisik menjadi berkas digital. Jika jumlah mesin pemindai ditambah 6 mesin, apakah seluruh dokumen dapat diproses dalam waktu kurang dari 8 jam?\nPilihlah informasi yang dapat digunakan untuk menjawab pertanyaan tersebut!\n(1) 18 mesin pemindai dapat menyelesaikan seluruh dokumen dalam waktu 16 jam.\n(2) Terdapat 2.400 dokumen yang harus dipindai.",
      "opsi": [
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
          "bobot": 5,
          "pembahasan": "Pernyataan (1):\n18 mesin pemindai dapat menyelesaikan pekerjaan dalam 16 jam. Jika jumlah mesin ditambah 6, maka:\n[gambar:gambar/no128_pembahasan1]\nKarena semakin banyak mesin, waktu yang dibutuhkan semakin sedikit, maka digunakan perbandingan berbalik nilai.\nx = (18 × 16)/24\nx = (3 × 16)/4\nx = (3 × 4)/1\n= 12 jam\nKarena 12 jam > 8 jam, maka waktu yang diperlukan tidak kurang dari 8 jam.\nJadi, pekerjaan tidak dapat diselesaikan dalam waktu kurang dari 8 jam.\nPernyataan (1) saja cukup untuk menjawab pertanyaan.\nPernyataan (2):\nDiketahui terdapat 2.400 dokumen yang harus dipindai.\nInformasi tersebut hanya menunjukkan jumlah dokumen, tetapi tidak memberikan informasi mengenai jumlah mesin maupun waktu yang diperlukan untuk menyelesaikan pekerjaan.\nPernyataan (2) saja tidak cukup.\nJadi, pernyataan (1) SAJA cukup, sedangkan pernyataan (2) SAJA tidak cukup."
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
    // ----- No. 129 ----- (Part_41 no. 51)
    {
      "soal": "Panitia kegiatan sedang menyusun rencana anggaran agar kebutuhan utama dapat dipenuhi sesuai alokasi dana. Dua komponen yang dicatat adalah biaya sewa tempat dan konsumsi.\n[tabel:Komponen|Anggaran//Sewa Tempat|x//Konsumsi|y]\nPertanyaan Utama:\nBerapakah jumlah anggaran Sewa Tempat dan Konsumsi?\nPilihlah informasi yang dapat digunakan untuk menjawab pertanyaan tersebut!\nPernyataan (1):\nAnggaran Sewa Tempat sebesar Rp6.000.000,00.\nPernyataan (2):\nAnggaran Konsumsi 30% lebih besar daripada anggaran Sewa Tempat.",
      "opsi": [
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) saja tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Dua pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
          "bobot": 5,
          "pembahasan": "Nilai yang ditanya: Total anggaran Sewa Tempat dan Konsumsi\nPernyataan (1):\nAnggaran Sewa Tempat sebesar Rp6.000.000,00.\nNamun, anggaran Konsumsi belum diketahui. Jadi, total anggaran belum dapat ditentukan.\nPernyataan (1) saja tidak cukup.\nPernyataan (2):\nAnggaran Konsumsi 30% lebih besar daripada anggaran Sewa Tempat, sehingga:\nKonsumsi = 130% × Sewa Tempat\nNamun, nilai Sewa Tempat belum diketahui. Jadi, total anggaran belum dapat ditentukan.\nPernyataan (2) saja tidak cukup.\nPernyataan (1) dan (2) bersama-sama:\nDiketahui, Sewa Tempat = Rp6.000.000\nKonsumsi = 130% × Sewa Tempat\nMaka,\nKonsumsi = 130% × 6.000.000\n= 7.800.000\nJadi, total anggaran adalah:\nSewa Tempat + Konsumsi = 6.000.000 + 7.800.000 = 13.800.000.\nJadi, kedua pernyataan bersama-sama cukup untuk menentukan total anggaran."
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
    // ----- No. 130 ----- (Part_41 no. 52)
    {
      "soal": "Sebuah kolam penampungan dapat diisi melalui beberapa saluran air. Setiap saluran memiliki debit yang sama. Data pengisian Kolam A dan Kolam B ditunjukkan pada tabel berikut.\n[tabel:Pengisian|Jumlah Saluran|Target Waktu//Kolam A|3 saluran|20 menit//Kolam B|n saluran|t menit]\nPertanyaan Utama:\nApakah Kolam B dapat terisi penuh dalam waktu paling lama 12 menit?\nPilihlah informasi yang dapat digunakan untuk menjawab pertanyaan tersebut!\nPernyataan (1):\nKolam B menggunakan 5 saluran air.\nPernyataan (2):\nKapasitas Kolam A dan Kolam B sama.",
      "opsi": [
        {
          "teks": "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) saja tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Dua pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
          "bobot": 5,
          "pembahasan": "Yang ditanyakan: Apakah Kolam B dapat terisi penuh dalam waktu paling lama 12 menit?\nPernyataan (1): Kolam B menggunakan 5 saluran air.\nNamun, belum diketahui apakah kapasitas Kolam A dan Kolam B sama. Oleh karena itu, waktu yang diperlukan untuk mengisi Kolam B belum dapat ditentukan.\nBelum bisa menjawab pertanyaan, maka pernyataan (1) saja tidak cukup.\nPernyataan (2): Kapasitas Kolam A dan Kolam B sama.\nNamun, jumlah saluran yang digunakan untuk mengisi Kolam B belum diketahui. Oleh karena itu, waktu pengisian Kolam B belum dapat ditentukan.\nBelum bisa menjawab pertanyaan, maka pernyataan (2) saja tidak cukup.\nPernyataan (1) dan (2) bersama-sama:\nDiketahui:\nKolam A = 3 saluran\nWaktu pengisian Kolam A = 20 menit\nKolam B = 5 saluran\nKapasitas kedua kolam sama\nKarena setiap saluran memiliki debit yang sama, maka:\n3 × 20 = 5 × t\n60 = 5t\nt = 12 menit\nJadi, waktu yang diperlukan untuk mengisi Kolam B adalah 12 menit.\nKarena waktu pengisian Kolam B adalah 12 menit, maka Kolam B dapat terisi penuh dalam waktu paling lama 12 menit atau t ≤ 12 menit.\nJadi, kedua pernyataan harus digunakan bersama-sama untuk mendapatkan jawaban."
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
    // ----- No. 131 ----- (Part_41 no. 56)
    {
      "soal": "Sebuah kelompok pembudidaya ikan nila membutuhkan sedikitnya 240 kg pakan untuk persediaan selama satu periode pemeliharaan. Tersedia lima jenis paket pakan dengan berat dan harga sebagai berikut.\n[tabel:Paket Pakan|Berat|Harga//A|20 kg|Rp310.000//B|30 kg|Rp450.000//C|40 kg|Rp580.000//D|50 kg|Rp750.000//E|60 kg|Rp900.000]\nDengan ketentuan:\n• Total pakan yang dibeli minimal 240 kg.\n• Kelebihan pakan dari kebutuhan maksimal 20 kg.\n• Jika terdapat beberapa kombinasi yang memenuhi ketentuan, dipilih kombinasi dengan total harga paling rendah.\nManakah kombinasi paket pakan yang memenuhi seluruh ketentuan dengan biaya paling rendah?",
      "opsi": [
        {
          "teks": "3 paket A dan 5 paket B",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "2 paket A dan 5 paket C",
          "bobot": 5,
          "pembahasan": "Pakan yang dibutuhkan minimal 240 kg, sedangkan kelebihan pakan maksimal 20 kg.\nMaka, total pakan harus berada pada rentang:\n240 ≤ total pakan ≤ 260 kg\n• 3 paket A dan 5 paket B\nTotal pakan:\n3(20) + 5(30) = 60 + 150\n= 210\nKarena 210 < 240, maka jumlah pakan tidak mencukupi.\nTidak memenuhi ketentuan.\n• 2 paket A dan 5 paket C\nTotal pakan:\n2(20) + 5(40) = 40 + 200\n= 240 kg\nKelebihan pakan:\n240 − 240 = 0 kg\nPilihan ini memenuhi ketentuan.\nTotal harga:\n2(310.000) + 5(580.000)\n= 620.000 + 2.900.000\n= Rp3.520.000\n• 2 paket B dan 3 paket E\nTotal pakan:\n2(30) + 3(60) = 60 + 180\n= 240 kg\nKelebihan pakan:\n240 − 240 = 0 kg\nPilihan ini memenuhi ketentuan.\nTotal harga:\n2(450.000) + 3(900.000)\n= 900.000 + 2.700.000\n= Rp3.600.000\n• 1 paket A, 3 paket C, dan 2 paket D\nTotal pakan:\n1(20) + 3(40) + 2(50)\n= 20 + 120 + 100\n= 240 kg\nKelebihan pakan:\n240 − 240 = 0 kg\nPilihan ini memenuhi ketentuan.\nTotal harga:\n1(310.000) + 3(580.000) + 2(750.000)\n= 310.000 + 1.740.000 + 1.500.000\n= Rp3.550.000\n• 2 paket A, 2 paket C, dan 3 paket D\nTotal pakan:\n2(20) + 2(40) + 3(50)\n= 40 + 80 + 150\n= 270 kg\nKelebihan pakan:\n270 − 240 = 30 kg\nKarena 30 kg > 20 kg.\nTidak memenuhi ketentuan.\nDari pilihan yang memenuhi ketentuan, total harganya adalah:\n• 2 paket A dan 5 paket C = Rp3.520.000\n• 2 paket B dan 3 paket E = Rp3.600.000\n• 1 paket A, 3 paket C, dan 2 paket D = Rp3.550.000\nJadi, harga terendah adalah Rp3.520.000 yang diperoleh dari 2 paket A dan 5 paket C."
        },
        {
          "teks": "2 paket B dan 3 paket E",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "1 paket A, 3 paket C, dan 2 paket D",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "2 paket A, 2 paket C, dan 3 paket D",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 152 ----- (Tryout SKD 2026 no. 42)
    {
      "soal": "Nilai yang paling dekat dengan hasil (439 × 83)/21 adalah ....",
      "opsi": [
        {
          "teks": "1.460",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "1.530",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "1.600",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "1.680",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "1.760",
          "bobot": 5,
          "pembahasan": "Langkah 1 - Bulatkan setiap angka\n439 ≈ 440\n83 ≈ 80\n21 ≈ 20\nLangkah 2 - Hitung versi bulat\n(440 × 80)/20 = 440 × 4 = 1.760\nLangkah 3 - Cocokkan dengan pilihan\nNilai eksaknya sekitar 1.735,1, dan pilihan yang paling dekat adalah 1.760. Pilihan 1.680 berjarak sekitar 55."
        }
      ]
    },
    // ----- No. 153 ----- (Tryout SKD 2026 no. 43)
    {
      "soal": "Nilai yang paling mendekati hasil dari (12,3% × 1.612)/0,253 adalah ....",
      "opsi": [
        {
          "teks": "200",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "400",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "760",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "800",
          "bobot": 5,
          "pembahasan": "Langkah 1 - Bulatkan setiap angka\n12,3% ≈ 12,5% = 1/8\n1.612 ≈ 1.600\n0,253 ≈ 0,25 = 1/4\nLangkah 2 - Hitung versi bulat\n(1/8 × 1.600)/(1/4) = 200/(1/4) = 200 × 4 = 800\nLangkah 3 - Cocokkan dengan pilihan\nNilai eksaknya sekitar 783,7. Selisihnya ke 800 adalah 16,3, sedangkan ke 760 adalah 23,7, sehingga jawabannya 800.\nTips cepat: Hafalkan 12,5% = 1/8. Membagi dengan 0,25 sama dengan mengalikan 4."
        },
        {
          "teks": "1.600",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 154 ----- (Tryout SKD 2026 no. 44)
    {
      "soal": "Pasangan bentuk perkalian yang mempunyai hasil sama adalah ....",
      "opsi": [
        {
          "teks": "2,8 × 30 dan 4,2 × 21",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "1,2 × 60 dan 0,18 × 40",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "1,4 × 55 dan 2,5 × 30",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "1,6 × 45 dan 2,4 × 30",
          "bobot": 5,
          "pembahasan": "1,6 × 45 = 72 dan 2,4 × 30 = 72. Hasilnya sama.\nTrik cepat: 1,6 dikali 3/2 menjadi 2,4, sedangkan 45 dikali 2/3 menjadi 30.\nKedua pengalinya saling berkebalikan, jadi hasil kalinya tetap.\nJika dihitung langsung: 1,6 × 45 = 16 × 4,5 = 72."
        },
        {
          "teks": "1,2 × 50 dan 1,8 × 75",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 155 ----- (Tryout SKD 2026 no. 45)
    {
      "soal": "Pasangan bentuk pembagian yang mempunyai hasil sama adalah ....",
      "opsi": [
        {
          "teks": "351 ÷ 27 dan 702 ÷ 36",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "448 ÷ 14 dan 896 ÷ 28",
          "bobot": 5,
          "pembahasan": "448 ÷ 14 = 32 dan 896 ÷ 28 = 32.\nPembilang dan penyebut sama-sama dikali 2, jadi hasil baginya tetap."
        },
        {
          "teks": "576 ÷ 18 dan 288 ÷ 36",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "405 ÷ 15 dan 810 ÷ 45",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "465 ÷ 15 dan 512 ÷ 16",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 156 ----- (Tryout SKD 2026 no. 46)
    {
      "soal": "Perhatikan tabel berikut.\n[tabel:Urutan ke-|Nilai//8|−41//9|−49//10|−57]\nNilai untuk urutan ke-17 adalah ....",
      "opsi": [
        {
          "teks": "−121",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "−113",
          "bobot": 5,
          "pembahasan": "Nilainya turun tetap −8 per urutan (−41 → −49 → −57).\nDari urutan ke-10 ke urutan ke-17 ada 17 − 10 = 7 langkah.\nNilai ke-17 = −57 − 7 × 8 = −57 − 56 = −113"
        },
        {
          "teks": "−105",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "−97",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "113",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 157 ----- (Tryout SKD 2026 no. 47)
    {
      "soal": "Perhatikan tabel berikut.\n[tabel:Urutan ke-|Nilai//4|30//9|50//19|90]\nNilai untuk urutan ke-31 adalah ....",
      "opsi": [
        {
          "teks": "130",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "134",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "138",
          "bobot": 5,
          "pembahasan": "Jarak urutannya tidak sama (5, lalu 10), jadi beda per urutan dihitung dari setiap pasangan baris:\n(50 − 30) ÷ (9 − 4) = 20 ÷ 5 = 4\n(90 − 50) ÷ (19 − 9) = 40 ÷ 10 = 4\nBeda per urutan tetap 4.\nDari urutan ke-19 ke urutan ke-31 ada 12 langkah.\nNilai ke-31 = 90 + 12 × 4 = 90 + 48 = 138"
        },
        {
          "teks": "142",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "170",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 158 ----- (Tryout SKD 2026 no. 48)
    {
      "soal": "Perhatikan tabel berikut.\n[tabel:Urutan ke-|Nilai//6|41//14|73//22|105]\nJumlah nilai urutan ke-17 dan urutan ke-27 adalah ....",
      "opsi": [
        {
          "teks": "202",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "206",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "210",
          "bobot": 5,
          "pembahasan": "Urutan melompat 8, nilai naik 32, sehingga beda per urutan = 32 ÷ 8 = 4.\n• Nilai ke-17 = 73 + 3 × 4 = 85\n• Nilai ke-27 = 105 + 5 × 4 = 125\n• Jumlah = 85 + 125 = 210"
        },
        {
          "teks": "214",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "218",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 159 ----- (Tryout SKD 2026 no. 49)
    {
      "soal": "Perhatikan tabel berikut.\n[tabel:Urutan ke-|Nilai//3|14//4|20//5|30//6|44]\nNilai 254 terletak pada urutan ke- ....",
      "opsi": [
        {
          "teks": "13",
          "bobot": 5,
          "pembahasan": "Selisih tingkat satu adalah 6, 10, 14. Selisih ini sendiri naik +4 setiap kali (selisih tingkat dua).\nLanjutkan deretnya sampai nilainya 254:\nUrutan ke-7 = 44 + 18 = 62\nUrutan ke-8 = 62 + 22 = 84\nUrutan ke-9 = 84 + 26 = 110\nUrutan ke-10 = 110 + 30 = 140\nUrutan ke-11 = 140 + 34 = 174\nUrutan ke-12 = 174 + 38 = 212\nUrutan ke-13 = 212 + 42 = 254\nJadi, nilai 254 ada di urutan ke-13."
        },
        {
          "teks": "14",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "15",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "16",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "21",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 160 ----- (Tryout SKD 2026 no. 50)
    {
      "soal": "Sebuah usaha katering menyimpan minyak goreng di dalam drum X dan drum Y. Berapa perbandingan volume minyak goreng di drum X terhadap drum Y?\nPerhatikan informasi tambahan berikut.\n(1) Jika 20 liter minyak goreng dari drum X dipindahkan ke drum Y, volume minyak goreng di kedua drum menjadi sama.\n(2) Jika 10 liter minyak goreng dari drum Y dipindahkan ke drum X, volume minyak goreng di drum X menjadi tiga kali volume minyak goreng di drum Y.\nInformasi mana saja yang bisa digunakan untuk menjawab pertanyaan?",
      "opsi": [
        {
          "teks": "Cukup informasi (1)",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Cukup informasi (2)",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Informasi (1) atau informasi (2)",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Gabungan informasi (1) dan informasi (2)",
          "bobot": 5,
          "pembahasan": "Misalkan X dan Y adalah volume minyak goreng (liter) di drum X dan drum Y.\nInfo (1) saja: X − 20 = Y + 20, sehingga X − Y = 40. Rasionya belum tunggal:\nX = 80 dan Y = 40 memberi 2 : 1.\nX = 60 dan Y = 20 memberi 3 : 1.\nTidak cukup.\nInfo (2) saja: X + 10 = 3(Y − 10), sehingga X = 3Y − 40. Rasionya juga belum tunggal:\nY = 40 dan X = 80 memberi 2 : 1.\nY = 30 dan X = 50 memberi 5 : 3.\nTidak cukup.\nGabungan: substitusikan info (2) ke info (1): (3Y − 40) − Y = 40, sehingga 2Y = 80. Jadi, Y = 40 dan X = 80, dan perbandingannya X : Y = 2 : 1. Cukup."
        },
        {
          "teks": "Gabungan informasi (1) dan informasi (2) tidak cukup untuk menjawab pertanyaan",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 161 ----- (Tryout SKD 2026 no. 51)
    {
      "soal": "Sebuah kelompok tani menanam bibit mangrove di kawasan pesisir. Setiap bibit yang ditanam hanya memiliki dua kemungkinan: tumbuh atau mati. Apakah jumlah bibit mangrove yang tumbuh lebih dari 300 batang?\nPerhatikan informasi tambahan berikut.\n(1) Sebanyak 85% dari bibit yang ditanam tumbuh dengan baik.\n(2) Bibit yang ditanam lebih dari 380 batang, dan persentase bibit yang mati tidak lebih dari 20%.\nInformasi mana saja yang bisa digunakan untuk menjawab pertanyaan tersebut?",
      "opsi": [
        {
          "teks": "Cukup informasi (1)",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Cukup informasi (2)",
          "bobot": 5,
          "pembahasan": "Info (1) saja: jumlah bibit yang ditanam tidak diketahui.\nJika ditanam 100 bibit, yang tumbuh 85 (tidak lebih dari 300).\nJika ditanam 400 bibit, yang tumbuh 340 (lebih dari 300). Tidak cukup.\nInfo (2) saja: bibit yang ditanam paling sedikit 381 batang, dan yang tumbuh paling sedikit 80%.\nPada kondisi terburuk, yang tumbuh 0,80 × 381 = 304,8, artinya minimal 305 batang.\nKondisi terburuk pun sudah lebih dari 300, sehingga jawabannya pasti “ya”. Cukup."
        },
        {
          "teks": "Informasi (1) atau informasi (2)",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Gabungan informasi (1) dan informasi (2)",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Gabungan informasi (1) dan informasi (2) tidak cukup untuk menjawab pertanyaan",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 162 ----- (Tryout SKD 2026 no. 52)
    {
      "soal": "Pengunjung sebuah museum pada akhir pekan terdiri atas pelajar, pengunjung umum, dan wisatawan asing. Berapa perbandingan jumlah pelajar terhadap jumlah wisatawan asing?\nPerhatikan informasi tambahan berikut.\n(1) Pelajar mencakup 60% dari seluruh pengunjung, dan jumlah pengunjung umum tiga kali jumlah wisatawan asing.\n(2) Seluruh pengunjung berjumlah 600 orang, dan jumlah pelajar 180 orang lebih banyak daripada pengunjung umum.\nInformasi mana saja yang bisa digunakan untuk menjawab pertanyaan?",
      "opsi": [
        {
          "teks": "Cukup informasi (1)",
          "bobot": 5,
          "pembahasan": "Info (1) saja: pelajar 60%, jadi pengunjung umum dan wisatawan asing bersama-sama 40%.\nUmum tiga kali wisatawan asing, jadi 40% itu terbagi menjadi 30% dan 10%.\nPelajar : wisatawan asing = 60 : 10 = 6 : 1. Cukup.\nInfo (2) saja: total dan selisihnya diketahui, tetapi pembagiannya belum pasti.\nJika pelajar 360, umum 180, dan wisatawan asing 60, perbandingannya 6 : 1.\nJika pelajar 380, umum 200, dan wisatawan asing 20, perbandingannya 19 : 1. Tidak cukup."
        },
        {
          "teks": "Cukup informasi (2)",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Informasi (1) atau informasi (2)",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Gabungan informasi (1) dan informasi (2)",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Gabungan informasi (1) dan informasi (2) tidak cukup untuk menjawab pertanyaan",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 163 ----- (Tryout SKD 2026 no. 53)
    {
      "soal": "Sebuah bengkel las menerima pesanan pagar dan kanopi. Setiap pagar membutuhkan 3 batang besi hollow, sedangkan setiap kanopi membutuhkan 2 batang. Jumlah pesanan empat bulan terakhir tercatat sebagai berikut.\n[tabel:Bulan|Pesanan Pagar (unit)|Pesanan Kanopi (unit)//Mei|10|3//Juni|12|6//Juli|14|12//Agustus|16|24]\nPemilik bengkel memperkirakan pesanan kedua produk pada September dan Oktober masih mengikuti pola masing-masing. Toko besi langganan baru membuka pengiriman lagi pada November. Saat ini bengkel menyimpan 410 batang besi hollow. Kesimpulan yang tepat adalah ....",
      "opsi": [
        {
          "teks": "Persediaan cukup dan masih tersisa 8 batang",
          "bobot": 5,
          "pembahasan": "• Pesanan pagar naik tetap 2 unit per bulan: September 18 dan Oktober 20, total 38 unit.\nBesi yang dibutuhkan = 38 × 3 = 114 batang.\n• Pesanan kanopi berlipat dua setiap bulan: September 48 dan Oktober 96, total 144 unit.\nBesi yang dibutuhkan = 144 × 2 = 288 batang.\n• Total kebutuhan = 114 + 288 = 402 batang. Sisa = 410 − 402 = 8 batang.\n[tabel:Bulan|Besi untuk Pagar|Besi untuk Kanopi|Total Batang//September|18 × 3 = 54|48 × 2 = 96|150//Oktober|20 × 3 = 60|96 × 2 = 192|252//Jumlah|114|288|402]"
        },
        {
          "teks": "Persediaan cukup dan masih tersisa 128 batang",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Persediaan cukup dan masih tersisa 228 batang",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Perlu menambah 88 batang",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Perlu menambah 98 batang",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 164 ----- (Tryout SKD 2026 no. 54)
    {
      "soal": "Satuan Penyelenggara Administrasi SIM di sebuah polres menjadwalkan ujian praktik bagi 432 pemohon dalam satu hari. Ujian semula akan dibagi rata ke 12 lintasan uji, tetapi 3 lintasan ditutup karena aspalnya diperbaiki. Seluruh pemohon tetap diuji hari itu dengan membagi rata ke lintasan yang masih dapat dipakai. Ujian satu pemohon membutuhkan 10 menit, dan setiap lintasan hanya boleh beroperasi paling lama 8 jam per hari. Penilaian yang tepat terhadap keputusan tersebut adalah ....",
      "opsi": [
        {
          "teks": "Tidak dapat dilaksanakan karena setiap lintasan harus beroperasi lebih dari 8 jam",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Dapat dilaksanakan karena setiap lintasan cukup beroperasi 6 jam",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Dapat dilaksanakan karena setiap lintasan menguji 36 pemohon",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Tidak dapat dilaksanakan karena setiap lintasan harus menguji 48 pemohon, lebih banyak dari rencana awal",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Dapat dilaksanakan karena setiap lintasan menguji 48 pemohon dalam waktu tepat 8 jam",
          "bobot": 5,
          "pembahasan": "Lintasan yang dapat dipakai = 12 − 3 = 9 lintasan. Pemohon per lintasan = 432 ÷ 9 = 48 orang.\nWaktu per lintasan = 48 × 10 menit = 480 menit = 8 jam. Angka ini tepat sama dengan batas operasional, jadi keputusan dapat dilaksanakan."
        }
      ]
    },
    // ----- No. 165 ----- (Tryout SKD 2026 no. 55)
    {
      "soal": "Dinas Pendidikan provinsi menyiapkan server sewaan untuk Sistem Penerimaan Murid Baru (SPMB) daring. Sistem membutuhkan daya olah paling sedikit 48 vCPU dan memori paling sedikit 176 GB. Pilihan server yang ditawarkan penyedia layanan cloud adalah sebagai berikut.\n[tabel:Tipe Server|vCPU|Memori (GB)|Biaya Sewa per Bulan//S-Alpha|4|16|Rp800.000,00//S-Beta|8|24|Rp1.200.000,00//S-Gamma|12|48|Rp2.000.000,00//S-Delta|16|64|Rp2.600.000,00]\nSetiap tipe dapat disewa lebih dari satu unit. Ketentuan yang berlaku adalah sebagai berikut.\n1. Total vCPU paling sedikit 48, dengan kelebihan tidak lebih dari 4 vCPU agar biaya lisensi perangkat lunak tidak membengkak.\n2. Total memori paling sedikit 176 GB.\n3. Jumlah server paling banyak 5 unit.\n4. Dipilih kombinasi dengan biaya sewa per bulan paling murah.\nKombinasi server yang sebaiknya disewa adalah ....",
      "opsi": [
        {
          "teks": "4 unit S-Beta dan 1 unit S-Delta",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "2 unit S-Beta dan 2 unit S-Delta",
          "bobot": 5,
          "pembahasan": "[tabel:Kombinasi|vCPU|Memori (GB)|Unit|Biaya per Bulan|Keterangan//4 S-Beta + 1 S-Delta|48|160|5|Rp7.400.000,00|Memori kurang 16 GB//2 S-Beta + 2 S-Delta|48|176|4|Rp7.600.000,00|Memenuhi dan termurah//3 S-Delta|48|192|3|Rp7.800.000,00|Memenuhi, tetapi lebih mahal//3 S-Beta + 2 S-Gamma|48|168|5|Rp7.600.000,00|Memori kurang 8 GB//4 S-Alpha + 2 S-Delta|48|192|6|Rp8.400.000,00|Unit melebihi 5]"
        },
        {
          "teks": "3 unit S-Delta",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "3 unit S-Beta dan 2 unit S-Gamma",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "4 unit S-Alpha dan 2 unit S-Delta",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 166 ----- (Tryout SKD 2026 no. 56)
    {
      "soal": "Pemerintah kabupaten harus menyediakan air bersih paling sedikit 900 m³ per bulan bagi warga sebuah pulau kecil selama 12 bulan ke depan. Anggaran yang tersedia untuk 12 bulan paling banyak Rp180.000.000,00. Tiga strategi diajukan sebagai berikut.\n[tabel:Strategi|Uraian|Pasokan per Bulan|Biaya//1|Membeli mesin desalinasi (pengolah air laut)|960 m³|Investasi Rp120.000.000,00 dan operasional Rp5.000.000,00 per bulan//2|Mengontrak kapal tangki air dengan paket penuh|900 m³|Rp15.000.000,00 per bulan//3|Membeli mesin desalinasi kecil dan mengontrak kapal tangki paket kecil|600 m³ + 270 m³|Investasi Rp60.000.000,00; operasional mesin Rp3.000.000,00 dan kapal Rp4.500.000,00 per bulan]\nKetentuan:\n1. Pasokan minimal 900 m³ per bulan.\n2. Total biaya 12 bulan tidak melebihi anggaran.\n3. Jika lebih dari satu strategi memenuhi, dipilih yang total biayanya paling rendah.\nStrategi yang paling tepat adalah ....",
      "opsi": [
        {
          "teks": "Strategi 1",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Strategi 2",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Strategi 3",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Strategi 1 dan Strategi 2 sama baik",
          "bobot": 5,
          "pembahasan": "[tabel:Strategi|Pasokan|Perhitungan Biaya 12 Bulan|Total|Keterangan//1|960 m³|120 juta + 12 × 5 juta|Rp180.000.000,00|Memenuhi (tepat anggaran)//2|900 m³|12 × 15 juta|Rp180.000.000,00|Memenuhi (tepat anggaran)//3|870 m³|60 juta + 12 × (3 juta + 4,5 juta)|Rp150.000.000,00|Pasokan kurang 30 m³]\nStrategi 1 dan 2 sama-sama memenuhi pasokan dengan total biaya yang sama, tepat sebesar anggaran. Karena itu keduanya sama baik."
        },
        {
          "teks": "Tidak ada strategi yang memenuhi ketentuan",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    }
  ]
};
