/* ===== BANK SOAL: KEMAMPUAN VERBAL (11 soal) =====
   Sumber: Try_Out_SKD_CASN_2027_Part_7.docx (nomor soal dan gambar mengikuti urutan file js: verbal, numerik, figural).
   Gambar: [gambar:gambar/no<nomor>_soal], [gambar:gambar/no<nomor>_opsi<A-E>],
           [gambar:gambar/no<nomor>_pembahasan<urutan>]  (ekstensi dicari otomatis oleh index.html)
   Tabel: [tabel:Judul1|Judul2//a|b//c|d] atau [tabel0:...] tanpa baris judul.
   Satu opsi bobot 5 (kunci), sisanya bobot 0. Opsi diacak otomatis saat ujian. */
window.BANK_SOAL = window.BANK_SOAL || {};
window.BANK_SOAL['kemampuan-verbal'] = {
  indikator: 'Kemampuan Verbal',
  soal: [
    // ----- No. 1 ----- (dokumen no. 31)
    {
      "soal": "Semua makanan yang sehat mengandung nutrisi yang baik.\nMakanan yang mengandung nutrisi yang baik dianggap penting oleh ahli gizi.\nMakanan ini tidak mengandung nutrisi yang baik.\nKesimpulan dari ketiga premis di atas adalah ...",
      "opsi": [
        {
          "teks": "Semua makanan mengandung nutrisi yang baik dan sehat.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Semua yang sehat dan mengandung nutrisi yang baik adalah makanan.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Makanan ini tidak sehat.",
          "bobot": 5,
          "pembahasan": "p = makanan sehat\nq = mengandung nutrisi yang baik\nr = dianggap penting oleh ahli gizi\n~q = tidak mengandung nutrisi yang baik\nSoal ini dapat diselesaikan dengan modus tollens:\nPremis 1: p → q\nPremis 2: ~q\nKesimpulan: ~p\nOleh karena itu, kesimpulan yang benar adalah makanan ini tidak sehat."
        },
        {
          "teks": "Makanan ini tidak dianggap penting.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Makanan ini mengandung nutrisi yang baik.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 2 ----- (dokumen no. 32)
    {
      "soal": "Seorang fotografer profesional menggunakan kamera digital terbaru.\nKamera digital terbaru biasanya lebih baik daripada kamera lama karena memiliki resolusi yang lebih tinggi.\nBagas berhasil mengambil foto dengan resolusi sangat tinggi.\nKesimpulan yang tepat adalah ...",
      "opsi": [
        {
          "teks": "Semua fotografer profesional mengambil foto dengan resolusi sangat tinggi karena menggunakan kamera digital terbaru.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Beberapa fotografer tidak mengambil foto dengan resolusi sangat tinggi karena menggunakan kamera lama.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Semua fotografer profesional, kecuali Bagas, menggunakan kamera lama.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Bagas mungkin fotografer profesional yang menggunakan kamera digital terbaru.",
          "bobot": 5,
          "pembahasan": "Premis pertama menyatakan bahwa fotografer profesional menggunakan kamera digital terbaru. Premis kedua menunjukkan bahwa kamera digital terbaru biasanya lebih baik karena memiliki resolusi lebih tinggi. Premis ketiga menyatakan bahwa Bagas berhasil mengambil foto dengan resolusi sangat tinggi.\nDari sini dapat disimpulkan bahwa Bagas mungkin menggunakan kamera digital terbaru, sehingga kesimpulan yang tepat adalah Bagas mungkin fotografer profesional yang menggunakan kamera digital terbaru."
        },
        {
          "teks": "Semua fotografer tidak mengambil foto dengan resolusi sangat tinggi karena menggunakan kamera lama.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 3 ----- (dokumen no. 33)
    {
      "soal": "Tidak ada yang memiliki sepeda berwarna kuning di Desa B.\nSepeda berwarna hijau diparkir di depan balai desa.\nKesimpulan dari kedua premis tersebut adalah ...",
      "opsi": [
        {
          "teks": "Sepeda berwarna hijau yang diparkir di depan balai desa berasal dari Desa B.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Semua sepeda yang diparkir di depan balai desa berasal dari Desa B.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Tidak ada sepeda dari Desa B yang diparkir di depan balai desa.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Sepeda berwarna kuning diparkir di depan balai desa.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Sepeda berwarna hijau yang diparkir di depan balai desa mungkin berasal dari Desa B.",
          "bobot": 5,
          "pembahasan": "Premis 1: Tidak ada yang memiliki sepeda berwarna kuning di Desa B.\nPremis 2: Sepeda berwarna hijau diparkir di depan balai desa.\nKesimpulan: Tidak ada hubungan langsung antara sepeda kuning dan sepeda hijau. Tidak ada informasi apakah sepeda hijau itu berasal dari Desa B atau dari tempat lain. Jadi, sepeda hijau tersebut mungkin berasal dari Desa B, tetapi hal itu tidak dapat dipastikan."
        }
      ]
    },
    // ----- No. 4 ----- (dokumen no. 34)
    {
      "soal": "Semua mahasiswa Universitas Y akan mendapatkan sanksi akademik jika tidak menyelesaikan tugas akhir.\nTidak satu pun mahasiswa Universitas Y yang mendapatkan sanksi akademik.\nKesimpulan yang tepat adalah ...",
      "opsi": [
        {
          "teks": "Semua mahasiswa Universitas Y tidak menyelesaikan tugas akhir.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Tidak satu pun mahasiswa Universitas Y yang menyelesaikan tugas akhir.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Sebagian mahasiswa Universitas Y menyelesaikan tugas akhir.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Semua mahasiswa Universitas Y menyelesaikan tugas akhir.",
          "bobot": 5,
          "pembahasan": "Premis 1: Semua mahasiswa Universitas Y akan mendapatkan sanksi akademik jika tidak menyelesaikan tugas akhir.\nPremis 2: Tidak satu pun mahasiswa Universitas Y yang mendapatkan sanksi akademik.\nKesimpulan: Karena tidak ada yang mendapat sanksi, semua mahasiswa pasti telah menyelesaikan tugas akhir."
        },
        {
          "teks": "Semua mahasiswa Universitas Y mendapatkan sanksi akademik.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 5 ----- (dokumen no. 35)
    {
      "soal": "Premis 1: Tidak ada siswa di kelas IPA yang mengikuti ekstrakurikuler musik.\nPremis 2: Semua anggota tim Olimpiade Sains berasal dari kelas IPA.\nKesimpulan yang paling tepat adalah ...",
      "opsi": [
        {
          "teks": "Beberapa anggota tim Olimpiade Sains mengikuti ekstrakurikuler musik.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Tidak semua anggota tim Olimpiade Sains mengikuti ekstrakurikuler musik.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Tidak ada anggota tim Olimpiade Sains yang mengikuti ekstrakurikuler musik.",
          "bobot": 5,
          "pembahasan": "Premis 1: Tidak ada siswa di kelas IPA yang mengikuti ekstrakurikuler musik.\nPremis 2: Semua anggota tim Olimpiade Sains berasal dari kelas IPA.\nKesimpulan: Karena semua anggota tim Olimpiade Sains berasal dari kelas IPA dan tidak ada siswa kelas IPA yang mengikuti ekstrakurikuler musik, tidak ada anggota tim Olimpiade Sains yang mengikuti ekstrakurikuler musik."
        },
        {
          "teks": "Semua anggota tim Olimpiade Sains mengikuti ekstrakurikuler musik.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Sebagian anggota tim Olimpiade Sains mengikuti ekstrakurikuler musik.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 6 ----- (dokumen no. 36)
    {
      "soal": "Membuat roti, menguleni adonan, memanggang adonan setara dengan ...",
      "opsi": [
        {
          "teks": "Menanam padi, menuai hasil, menggiling padi",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Membuat kopi, menggiling biji, menyeduh kopi",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Membuat baju, memotong kain, menjahit baju",
          "bobot": 5,
          "pembahasan": "Membuat roti, menguleni adonan, dan memanggang adonan menggambarkan tahapan memproses bahan hingga menjadi produk. Pola ini sama dengan membuat baju, memotong kain, dan menjahit baju."
        },
        {
          "teks": "Membuat meja, memotong kayu, mengecat kerangka",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Membuat lukisan, mencampur warna, melukis di kanvas",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 7 ----- (dokumen no. 37)
    {
      "soal": "KAYU : PAPAN : MEJA = ...",
      "opsi": [
        {
          "teks": "Susu : Keju : Sandwich",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Air : Es : Minuman",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Kulit : Sepatu : Kaki",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Benang : Kain : Baju",
          "bobot": 5,
          "pembahasan": "Kayu adalah bahan mentah yang diolah menjadi papan, lalu papan digunakan untuk membuat meja. Hubungan ini menunjukkan perubahan bahan mentah menjadi bahan setengah jadi dan akhirnya menjadi produk jadi.\nJawaban yang paling tepat adalah Benang : Kain : Baju karena menunjukkan proses bertahap yang serupa. Benang diolah menjadi kain, lalu kain digunakan untuk membuat baju."
        },
        {
          "teks": "Logam : Batu : Patung",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 8 ----- (dokumen no. 54)
    {
      "soal": "Terdapat beberapa wahana yang tersebar di berbagai kota. Wahana Q berada di kota A, B, dan C. Wahana R berada di kota D dan E. Wahana S berada di kota F, sedangkan wahana P berada di semua kota yang tidak memiliki wahana Q. Berdasarkan informasi tersebut, kota manakah yang memiliki wahana terbanyak?",
      "opsi": [
        {
          "teks": "Kota A dan Kota B",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Kota B dan Kota F",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Kota D, Kota E, dan Kota F",
          "bobot": 5,
          "pembahasan": "Informasi yang diberikan:\n• Wahana Q berada di kota A, B, dan C.\n• Wahana R berada di kota D dan E.\n• Wahana S berada di kota F.\n• Wahana P berada di kota yang tidak memiliki wahana Q, yaitu kota D, E, dan F.\nJumlah wahana di setiap kota:\n• Kota A: wahana Q (1)\n• Kota B: wahana Q (1)\n• Kota C: wahana Q (1)\n• Kota D: wahana R dan P (2)\n• Kota E: wahana R dan P (2)\n• Kota F: wahana S dan P (2)\nJadi, kota yang memiliki wahana terbanyak adalah Kota D, E, dan F."
        },
        {
          "teks": "Kota A dan Kota D",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Kota C dan Kota E",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 9 ----- (dokumen no. 55)
    {
      "soal": "Empat orang siswa, yaitu Abel, Dominica, Natasya, dan Shalza, duduk di meja persegi dengan satu orang di setiap sisinya.\n• Setiap siswa pandai dalam satu mata pelajaran yang berbeda: matematika, fisika, kimia, atau biologi.\n• Abel pandai matematika.\n• Shalza tidak berhadapan dengan Dominica.\n• Dominica berhadapan dengan siswa yang pandai kimia.\n• Siswa yang pandai fisika bersebelahan dengan siswa yang pandai kimia.\nPernyataan yang pasti benar adalah ...",
      "opsi": [
        {
          "teks": "Dominica pandai fisika",
          "bobot": 0,
          "pembahasan": "Pernyataan salah karena Dominica pandai biologi."
        },
        {
          "teks": "Dominica duduk di kiri Shalza",
          "bobot": 0,
          "pembahasan": "Pernyataan mungkin benar, tetapi tidak pasti, karena Dominica bisa duduk di kanan atau di kiri Shalza."
        },
        {
          "teks": "Natasya pandai kimia",
          "bobot": 5,
          "pembahasan": "Dari pernyataan yang ada, tidak terdapat petunjuk apakah Abel berada di kanan atau di kiri Dominica, sehingga terdapat dua kemungkinan:\n[gambar:gambar/no9_pembahasan1]\nPada kedua kemungkinan tersebut, Natasya pandai kimia. Jadi, pernyataan ini pasti benar."
        },
        {
          "teks": "Natasya duduk di kiri Shalza",
          "bobot": 0,
          "pembahasan": "Pernyataan mungkin benar, tetapi tidak pasti, karena Natasya bisa duduk di kanan atau di kiri Shalza."
        },
        {
          "teks": "Shalza pandai biologi",
          "bobot": 0,
          "pembahasan": "Pernyataan salah karena Shalza pandai fisika."
        }
      ]
    },
    // ----- No. 10 ----- (dokumen no. 56)
    {
      "soal": "Sebuah minibus memiliki dua baris kursi di belakang sopir dan pendamping sopir. Setiap baris terdiri atas empat kursi.\n1) Terdapat 7 penumpang yang menempati kursi-kursi tersebut, yaitu Josh, Kamila, Lion, Maharatu, Nurul, Pingkan, dan Raja.\n2) Maharatu dan Josh duduk bersebelahan.\n3) Lion dan Maharatu berada di lajur ke belakang yang sama.\n4) Kamila dan Lion duduk bersebelahan di baris belakang.\nJika Pingkan duduk di pojok belakang tepat di belakang Josh dan Raja duduk di depan kursi kosong, pernyataan yang benar adalah ...",
      "opsi": [
        {
          "teks": "Kamila duduk di belakang Nurul",
          "bobot": 5,
          "pembahasan": "Misalkan:\nM = Maharatu\nJ = Josh\nL = Lion\nK = Kamila\nR = Raja\nN = Nurul\nP = Pingkan\nSusunannya (dengan Pingkan di pojok kiri belakang):\n1) Pingkan duduk di pojok belakang dan Josh tepat di depannya.\n2) Maharatu dan Josh duduk bersebelahan, sehingga Maharatu berada di sebelah kanan Josh.\n3) Lion dan Maharatu berada di lajur yang sama, sehingga Lion duduk di belakang Maharatu, yaitu di sebelah kanan Pingkan.\n4) Kamila duduk bersebelahan dengan Lion di baris belakang, yaitu di sebelah kanan Lion.\n5) Raja duduk di depan kursi kosong, sehingga kursi di sebelah Kamila pasti kosong dan Nurul berada di antara Maharatu dan Raja.\nSehingga terbentuk:\n[gambar:gambar/no10_pembahasan1]\nJadi, pernyataan yang benar adalah Kamila duduk di belakang Nurul."
        },
        {
          "teks": "Lion di sebelah kursi kosong",
          "bobot": 0,
          "pembahasan": "Pernyataan salah. Kursi kosong berada di sebelah Kamila, bukan Lion."
        },
        {
          "teks": "Raja duduk di sebelah Maharatu",
          "bobot": 0,
          "pembahasan": "Pernyataan salah. Raja duduk di sebelah Nurul."
        },
        {
          "teks": "Nurul di sebelah kursi kosong",
          "bobot": 0,
          "pembahasan": "Pernyataan salah. Nurul berada di antara Maharatu dan Raja, sedangkan kursi kosong ada di baris belakang."
        },
        {
          "teks": "Josh duduk di sebelah Nurul",
          "bobot": 0,
          "pembahasan": "Pernyataan salah. Di antara Josh dan Nurul ada Maharatu."
        }
      ]
    },
    // ----- No. 11 ----- (dokumen no. 57)
    {
      "soal": "Bu Lili akan berdiskusi dengan enam siswanya, yaitu Amanda, Bagus, Calista, Daniel, Eksanti, dan Faiz. Mereka menempati delapan kursi yang tersusun melingkar.\n1) Bu Lili duduk berhadapan dengan Faiz.\n2) Bagus duduk di kiri Bu Lili, terpisah satu kursi, dan berhadapan dengan Amanda.\n3) Calista duduk tepat di kanan Faiz dan berhadapan dengan Eksanti.\nJika Daniel duduk di kiri Faiz, pernyataan yang benar adalah ...",
      "opsi": [
        {
          "teks": "Amanda terpisah satu kursi dengan kursi kosong",
          "bobot": 0,
          "pembahasan": "Pernyataan salah karena Amanda terpisah dua kursi dari kursi kosong."
        },
        {
          "teks": "Daniel menempati kursi tepat di sebelah kiri Amanda",
          "bobot": 0,
          "pembahasan": "Pernyataan salah karena Daniel menempati kursi tepat di sebelah kanan Amanda."
        },
        {
          "teks": "Bagus dan Faiz dipisahkan oleh dua kursi",
          "bobot": 0,
          "pembahasan": "Pernyataan salah karena Bagus dan Faiz hanya dipisahkan satu kursi."
        },
        {
          "teks": "Eksanti duduk bersebelahan dengan kursi kosong",
          "bobot": 0,
          "pembahasan": "Pernyataan salah karena Eksanti bersebelahan dengan Bu Lili dan Amanda."
        },
        {
          "teks": "Kursi kosong ada di antara Bu Lili dan Bagus",
          "bobot": 5,
          "pembahasan": "Misalkan:\nBL = Bu Lili\nA = Amanda\nB = Bagus\nC = Calista\nD = Daniel\nE = Eksanti\nF = Faiz\nGambar lingkaran dengan delapan tempat duduk, lalu susun pernyataan yang diketahui secara melingkar sehingga terbentuk:\n[gambar:gambar/no11_pembahasan1]\nJadi, pernyataan yang benar adalah kursi kosong ada di antara Bu Lili dan Bagus."
        }
      ]
    }
  ]
};
