/* ===== BANK SOAL: KEMAMPUAN VERBAL (51 soal) =====
   Sumber: Try_Out_SKD_CASN_2027_Part_7.docx Part_39.docx, Part_40.docx, dan Part_41.docx, Soal_Tryout_SKD_2026.docx (nomor soal dan gambar mengikuti urutan file js: verbal, numerik, figural).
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
    },
    // ----- No. 36 ----- (Part_39 no. 31)
    {
      "soal": "Tidak ada peneliti yang terlibat dalam proyek rahasia yang diperbolehkan memublikasikan hasil risetnya.\nSeorang peneliti baru saja memublikasikan hasil risetnya di jurnal internasional dan memperoleh penghargaan.\nKesimpulan yang paling tepat adalah ...",
      "opsi": [
        {
          "teks": "Semua peneliti yang memperoleh penghargaan tidak terlibat dalam proyek rahasia.",
          "bobot": 0,
          "pembahasan": "Kesimpulan ini menggeneralisasi semua peneliti yang memperoleh penghargaan, sedangkan premis hanya memberikan informasi tentang seorang peneliti."
        },
        {
          "teks": "Peneliti tersebut tidak terlibat dalam proyek rahasia.",
          "bobot": 5,
          "pembahasan": "Premis pertama menyatakan bahwa tidak ada peneliti yang terlibat dalam proyek rahasia yang diperbolehkan memublikasikan hasil risetnya. Dengan kata lain, jika seorang peneliti dapat memublikasikan hasil risetnya, ia bukan peneliti yang terlibat dalam proyek rahasia.\nPada premis kedua diketahui bahwa seorang peneliti telah memublikasikan hasil risetnya di jurnal internasional. Oleh sebab itu, peneliti tersebut tidak mungkin terlibat dalam proyek rahasia.\nJadi, kesimpulan yang paling tepat adalah peneliti tersebut tidak terlibat dalam proyek rahasia."
        },
        {
          "teks": "Semua peneliti yang tidak terlibat proyek rahasia pasti memperoleh penghargaan.",
          "bobot": 0,
          "pembahasan": "Kesimpulan ini tidak didukung oleh informasi dalam premis."
        },
        {
          "teks": "Tidak ada peneliti yang boleh memublikasikan hasil riset.",
          "bobot": 0,
          "pembahasan": "Kesimpulan ini tidak didukung oleh informasi dalam premis."
        },
        {
          "teks": "Sebagian peneliti proyek rahasia memperoleh penghargaan internasional.",
          "bobot": 0,
          "pembahasan": "Kesimpulan ini tidak didukung oleh informasi dalam premis."
        }
      ]
    },
    // ----- No. 37 ----- (Part_39 no. 32)
    {
      "soal": "Semua perangkat yang menggunakan energi surya dapat mengubah energi matahari menjadi energi listrik. Sebagian perangkat yang digunakan di sekolah menggunakan energi surya. Sementara itu, beberapa perangkat di sekolah masih menggunakan sumber energi lain.\nBerdasarkan pernyataan tersebut, simpulan yang paling tepat adalah ...",
      "opsi": [
        {
          "teks": "Semua perangkat di sekolah menggunakan energi surya.",
          "bobot": 0,
          "pembahasan": "Pernyataan ini terlalu luas atau tidak dapat disimpulkan dari informasi yang diberikan."
        },
        {
          "teks": "Sebagian perangkat di sekolah dapat mengubah energi matahari menjadi energi listrik.",
          "bobot": 5,
          "pembahasan": "Berdasarkan pernyataan pertama, semua perangkat yang menggunakan energi surya dapat mengubah energi matahari menjadi energi listrik. Kemudian, diketahui bahwa sebagian perangkat yang digunakan di sekolah menggunakan energi surya.\nJadi, sebagian perangkat di sekolah dapat mengubah energi matahari menjadi energi listrik."
        },
        {
          "teks": "Semua perangkat yang menggunakan energi surya digunakan di sekolah.",
          "bobot": 0,
          "pembahasan": "Pernyataan ini terlalu luas atau tidak dapat disimpulkan dari informasi yang diberikan."
        },
        {
          "teks": "Sebagian perangkat di sekolah tidak dapat menggunakan energi listrik.",
          "bobot": 0,
          "pembahasan": "Pernyataan ini terlalu luas atau tidak dapat disimpulkan dari informasi yang diberikan."
        },
        {
          "teks": "Semua perangkat di sekolah menggunakan sumber energi lain.",
          "bobot": 0,
          "pembahasan": "Pernyataan ini terlalu luas atau tidak dapat disimpulkan dari informasi yang diberikan."
        }
      ]
    },
    // ----- No. 38 ----- (Part_39 no. 33)
    {
      "soal": "Semua anggota tim seleksi beasiswa tidak diperbolehkan menjadi peserta seleksi beasiswa. Sebagian peserta seleksi beasiswa mengikuti program persiapan akademik. Sementara itu, di lembaga tersebut terdapat berbagai program pengembangan akademik.\nBerdasarkan pernyataan di atas, manakah simpulan yang paling tepat?",
      "opsi": [
        {
          "teks": "Semua peserta program persiapan akademik merupakan anggota tim seleksi beasiswa.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Semua peserta seleksi beasiswa mengikuti program persiapan akademik.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Sebagian peserta program persiapan akademik bukan anggota tim seleksi beasiswa.",
          "bobot": 5,
          "pembahasan": "Anggota tim seleksi beasiswa tidak diperbolehkan menjadi peserta seleksi beasiswa. Artinya, peserta seleksi beasiswa bukan anggota tim seleksi beasiswa.\nSelanjutnya, diketahui bahwa sebagian peserta seleksi beasiswa mengikuti program persiapan akademik. Karena peserta tersebut bukan anggota tim seleksi beasiswa, sebagian peserta program persiapan akademik juga bukan anggota tim seleksi beasiswa.\nJadi, simpulan yang paling tepat adalah sebagian peserta program persiapan akademik bukan anggota tim seleksi beasiswa."
        },
        {
          "teks": "Sebagian anggota tim seleksi beasiswa mengikuti program persiapan akademik.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Semua anggota tim seleksi beasiswa mengikuti program pengembangan akademik.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 39 ----- (Part_39 no. 34)
    {
      "soal": "GANDUM : ROTI = ...",
      "opsi": [
        {
          "teks": "Padi : Petani",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Sapi : Susu",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Kapas : Pakaian",
          "bobot": 5,
          "pembahasan": "Gandum merupakan bahan baku utama untuk membuat roti. Hubungan yang sama terdapat pada kapas, yang merupakan bahan baku utama untuk membuat pakaian."
        },
        {
          "teks": "Karet : Getah",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Kayu : Hutan",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 40 ----- (Part_39 no. 35)
    {
      "soal": "KEMARAU : KEKERINGAN = ...",
      "opsi": [
        {
          "teks": "Hujan : Banjir",
          "bobot": 5,
          "pembahasan": "Kemarau merupakan kondisi cuaca yang dapat menyebabkan bencana kekeringan. Hubungan yang sama terdapat pada hujan, yang merupakan kondisi cuaca yang dapat menyebabkan bencana banjir."
        },
        {
          "teks": "Api : Asap",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Angin : Badai",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Salju : Dingin",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Malam : Gelap",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 41 ----- (Part_39 no. 36)
    {
      "soal": "Gajah liar memiliki belalai panjang dan gading keras untuk mencari makan.\nHubungan pada kalimat tersebut sama dengan ...",
      "opsi": [
        {
          "teks": "Singa jantan memiliki surai lebat dan taring tajam untuk menakuti musuh.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Lebah madu memiliki sayap tipis dan sengat beracun untuk melindungi sarang.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Burung pelatuk memiliki paruh runcing dan cakar kuat untuk mencari serangga.",
          "bobot": 5,
          "pembahasan": "Belalai panjang dan gading keras merupakan bagian tubuh gajah liar untuk mencari makanan di alam. Hubungan yang sama terdapat pada paruh runcing dan cakar kuat, yang merupakan bagian tubuh burung pelatuk untuk mencari makanan (serangga) di alam."
        },
        {
          "teks": "Jerapah Afrika memiliki leher panjang dan kaki tinggi untuk berlari kencang.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Katak hijau memiliki kulit berlendir dan kaki berselaput untuk berenang cepat.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 42 ----- (Part_39 no. 37)
    {
      "soal": "Pelukis menggunakan kuas dan palet untuk membuat lukisan.\nHubungan logika pada kalimat tersebut sama dengan ...",
      "opsi": [
        {
          "teks": "Petani menggunakan traktor dan cangkul untuk menggali tanah.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Nelayan menggunakan pancing dan jaring untuk menangkap ikan.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Dokter menggunakan stetoskop dan senter untuk memeriksa pasien.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Penjahit menggunakan jarum dan benang untuk membuat pakaian.",
          "bobot": 5,
          "pembahasan": "Kuas dan palet merupakan alat kerja pelukis untuk menciptakan karya atau barang baru. Hubungan yang sama terdapat pada jarum dan benang, yang merupakan alat kerja penjahit untuk menciptakan karya atau barang baru."
        },
        {
          "teks": "Tukang menggunakan palu dan gergaji untuk memotong kayu.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 43 ----- (Part_39 no. 55)
    {
      "soal": "Terdapat 6 orang yaitu A, B, C, D, E, dan F yang duduk melingkar di sebuah meja. Mereka mengikuti aturan berikut:\n• A duduk berhadapan dengan D\n• B terpisah satu kursi dari A\n• C tidak duduk di sebelah F\n• E duduk tepat di sebelah kanan D\n• F duduk di sebelah B\nSiapakah yang kemungkinan duduk di sebelah kiri C?",
      "opsi": [
        {
          "teks": "A",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "B",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "D",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "E",
          "bobot": 5,
          "pembahasan": "Pertama, gambar lingkaran dan beri enam tempat untuk mengisi nama-nama. Selanjutnya, susun pernyataan yang diketahui secara melingkar.\n[gambar:gambar/no43_pembahasan1]\nSehingga, berdasarkan gambar tersebut diketahui yang kemungkinan duduk di sebelah kiri C adalah E."
        },
        {
          "teks": "F",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 44 ----- (Part_39 no. 56)
    {
      "soal": "Lima berkas, yaitu berkas P, Q, R, S, dan T, diperiksa secara berurutan. Setiap berkas memiliki salah satu dari tiga status, yaitu disetujui, perlu revisi, atau ditolak.\nDiketahui bahwa:\n(1) Berkas kelima memiliki status yang sama dengan berkas kedua.\n(2) Setidaknya satu berkas berstatus perlu revisi.\nManakah susunan status berkas yang memenuhi seluruh ketentuan tersebut?",
      "opsi": [
        {
          "teks": "P (ditolak), Q (disetujui), R (perlu revisi), S (ditolak), T (disetujui)",
          "bobot": 5,
          "pembahasan": "Berkas kedua dan berkas kelima sama-sama berstatus disetujui, serta terdapat berkas yang berstatus perlu revisi.\nJadi, susunan ini memenuhi seluruh ketentuan."
        },
        {
          "teks": "P (disetujui), Q (perlu revisi), R (ditolak), S (disetujui), T (disetujui)",
          "bobot": 0,
          "pembahasan": "Tidak sesuai ketentuan karena berkas kedua berstatus perlu revisi, sedangkan berkas kelima berstatus disetujui."
        },
        {
          "teks": "P (perlu revisi), Q (disetujui), R (ditolak), S (perlu revisi), T (ditolak)",
          "bobot": 0,
          "pembahasan": "Tidak sesuai ketentuan karena berkas kedua berstatus disetujui, sedangkan berkas kelima berstatus ditolak."
        },
        {
          "teks": "P (disetujui), Q (ditolak), R (perlu revisi), S (ditolak), T (disetujui)",
          "bobot": 0,
          "pembahasan": "Tidak sesuai ketentuan karena berkas kedua berstatus ditolak, sedangkan berkas kelima berstatus disetujui."
        },
        {
          "teks": "P (ditolak), Q (perlu revisi), R (disetujui), S (disetujui), T (ditolak)",
          "bobot": 0,
          "pembahasan": "Tidak sesuai ketentuan karena berkas kedua berstatus perlu revisi, sedangkan berkas kelima berstatus ditolak."
        }
      ]
    },
    // ----- No. 71 ----- (Part_40 no. 31)
    {
      "soal": "Penggunaan transportasi umum dapat mengurangi kemacetan karena mampu mengangkut banyak orang dalam satu kendaraan. Oleh karena itu, semakin banyak masyarakat beralih ke transportasi umum, semakin berkurang kemacetan di kota.\nManakah pernyataan berikut yang MEMPERLEMAH pernyataan di atas?",
      "opsi": [
        {
          "teks": "Transportasi umum memiliki kapasitas penumpang yang lebih besar daripada kendaraan pribadi",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Banyak transportasi umum memiliki jadwal keberangkatan yang tidak menentu sehingga masyarakat tetap memilih kendaraan pribadi",
          "bobot": 5,
          "pembahasan": "Pernyataan pada soal menyatakan bahwa semakin banyak masyarakat beralih ke transportasi umum, maka kemacetan akan semakin berkurang. Pernyataan bahwa banyak transportasi umum memiliki jadwal keberangkatan yang tidak menentu sehingga masyarakat tetap memilih kendaraan pribadi jelas memperlemah pernyataan tersebut. Kendala itu membuat peralihan ke transportasi umum tidak terjadi secara optimal sehingga kemacetan belum tentu berkurang. Sementara itu, pernyataan lainnya tidak memperlemah, bahkan cenderung mendukung pernyataan pada soal."
        },
        {
          "teks": "Sebagian besar masyarakat menggunakan transportasi umum untuk pergi bekerja",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pemerintah terus menambah jumlah armada transportasi umum di perkotaan",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Penggunaan transportasi umum dapat mengurangi jumlah kendaraan pribadi di jalan",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 72 ----- (Part_40 no. 32)
    {
      "soal": "Argumen 1: Upaya meningkatkan prestasi belajar siswa dapat dilakukan dengan menambah durasi belajar.\nArgumen 2: Upaya meningkatkan prestasi belajar siswa harus disertai dengan penggunaan metode pembelajaran yang efektif.\nFakta di lapangan: Siswa yang memiliki durasi belajar lebih lama tidak selalu memperoleh nilai yang lebih tinggi karena sebagian siswa justru mengalami kelelahan dan kesulitan berkonsentrasi.\nSimpulan mengenai fakta tersebut adalah...",
      "opsi": [
        {
          "teks": "Memperkuat argumen 1",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Memperkuat argumen 2",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Memperlemah argumen 1",
          "bobot": 5,
          "pembahasan": "Fakta bahwa siswa yang memiliki durasi belajar lebih lama tidak selalu memperoleh nilai yang lebih tinggi menunjukkan bahwa menambah durasi belajar tidak selalu meningkatkan prestasi belajar. Bahkan, durasi belajar yang terlalu lama dapat menyebabkan kelelahan dan menurunkan konsentrasi. Hal tersebut bertentangan dengan argumen 1 yang menyatakan bahwa peningkatan durasi belajar dapat dilakukan untuk meningkatkan prestasi siswa. Oleh karena itu, fakta tersebut memperlemah argumen 1."
        },
        {
          "teks": "Memperlemah argumen 2",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Fakta tersebut tidak relevan dengan argumen 1 maupun argumen 2",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 73 ----- (Part_40 no. 33)
    {
      "soal": "Dalam program pelatihan digital sekolah, semua guru yang mengikuti pelatihan pemanfaatan teknologi pembelajaran merupakan guru yang telah memiliki akun platform pembelajaran sekolah.\nSemua guru yang memiliki akun platform pembelajaran sekolah merupakan guru yang telah mendapatkan akses ke jaringan internet sekolah.\nKesimpulan:\n1. Semua guru yang mendapatkan akses ke jaringan internet sekolah merupakan guru yang mengikuti pelatihan pemanfaatan teknologi pembelajaran.\n2. Semua guru yang mengikuti pelatihan pemanfaatan teknologi pembelajaran tidak mendapatkan akses ke jaringan internet sekolah.",
      "opsi": [
        {
          "teks": "Hanya kesimpulan (1) yang tepat",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Hanya kesimpulan (2) yang tepat",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Kesimpulan (1) dan (2) tidak relevan",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Kesimpulan (1) atau (2) tepat",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Baik kesimpulan (1) maupun (2) tidak ada yang tepat",
          "bobot": 5,
          "pembahasan": "Premis menyatakan bahwa guru yang mengikuti pelatihan memiliki akun platform pembelajaran dan guru yang memiliki akun tersebut mendapatkan akses ke jaringan internet sekolah. Jadi, hubungan yang dapat disimpulkan adalah guru yang mengikuti pelatihan pemanfaatan teknologi pembelajaran mendapatkan akses ke jaringan internet sekolah. Kesimpulan (1) tidak tepat karena membalik hubungan tersebut, yaitu menganggap semua guru yang mendapatkan akses internet pasti mengikuti pelatihan. Kesimpulan (2) juga tidak tepat karena justru bertentangan dengan hubungan yang terdapat dalam premis. Dengan demikian, baik kesimpulan (1) maupun (2) tidak ada yang tepat."
        }
      ]
    },
    // ----- No. 74 ----- (Part_40 no. 34)
    {
      "soal": "DIVERSIFIKASI : KERUGIAN = …",
      "opsi": [
        {
          "teks": "Spekulasi : Keuntungan",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Reboisasi : Hutan",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Konservasi : Kepunahan",
          "bobot": 5,
          "pembahasan": "Diversifikasi adalah tindakan menyebar jenis investasi atau unit usaha untuk mencegah kerugian (agar terhindar dari kebangkrutan total saat satu sektor gagal). Hal yang sama berlaku pada konservasi, yaitu tindakan melindungi kawasan atau satwa alam untuk mencegah kepunahan (agar terhindar dari hilangnya spesies di masa depan)."
        },
        {
          "teks": "Investigasi : Tersangka",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Klarifikasi : Fakta",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 75 ----- (Part_40 no. 35)
    {
      "soal": "AKREDITASI : KUALITAS = …",
      "opsi": [
        {
          "teks": "Regulasi : Pelanggaran",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Lisensi : Izin",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Evaluasi : Keputusan",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Nominasi : Penghargaan",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Validasi : Kebenaran",
          "bobot": 5,
          "pembahasan": "Akreditasi adalah proses penilaian kelayakan suatu lembaga untuk menjamin standar kualitas (agar layak dan terpercaya untuk beroperasi). Hal yang sama berlaku pada validasi, yaitu proses pengujian kelayakan suatu instrumen atau data untuk menjamin kebenaran (agar hasil penelitian akurat dan tidak bias)."
        }
      ]
    },
    // ----- No. 76 ----- (Part_40 no. 36)
    {
      "soal": "Komputer memiliki prosesor dan memori internal untuk memproses data.\nHubungan ini sama dengan...",
      "opsi": [
        {
          "teks": "Kipas angin memiliki baling-baling dan kerangka besi untuk menghasilkan angin.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Televisi tabung menggunakan antena luar dan kabel listrik untuk menangkap sinyal.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Ponsel pintar memiliki motherboard dan baterai tanam untuk menjalankan aplikasi.",
          "bobot": 5,
          "pembahasan": "Prosesor dan memori internal merupakan komponen di dalam perangkat yang dibutuhkan komputer untuk memproses data. Hal yang sama terdapat pada motherboard dan baterai tanam yang merupakan komponen di dalam perangkat yang dibutuhkan ponsel pintar untuk menjalankan aplikasi."
        },
        {
          "teks": "Sepeda gunung memiliki pedal kayuh dan rantai besi untuk menggerakkan roda.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Mesin tik memiliki tombol huruf dan pita tinta untuk mencetak tulisan.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 77 ----- (Part_40 no. 37)
    {
      "soal": "Koki mencampur tepung terigu dan ragi.\nHubungan ini sama dengan...",
      "opsi": [
        {
          "teks": "Penjahit memotong kain sutra dan benang.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pekerja bangunan mencampur semen dan pasir.",
          "bobot": 5,
          "pembahasan": "Tepung terigu dan ragi merupakan bahan dasar yang dicampur koki untuk membuat adonan roti. Hal yang sama terdapat pada semen dan pasir yang merupakan bahan dasar yang dicampur pekerja bangunan untuk membuat adukan semen."
        },
        {
          "teks": "Tukang kayu memaku papan jati dan triplek tebal.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Petani menaburkan pupuk kompos dan bibit unggul.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Montir memasang busi baru dan kampas rem.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 78 ----- (Part_40 no. 53)
    {
      "soal": "Dalam sebuah acara terdapat lima peserta, yaitu Radit, Lili, Ayu, Raden, dan Dodi yang akan tampil secara berurutan. Radit tampil setelah Lili dan sebelum Ayu. Selain itu, Dodi tampil sebelum Raden, sedangkan Raden tampil sebelum Ayu.\nSiapakah peserta yang tampil terakhir?",
      "opsi": [
        {
          "teks": "Radit",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Lili",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Raden",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Ayu",
          "bobot": 5,
          "pembahasan": "Susun urutan penampilan berdasarkan informasi yang diketahui.\nLili < Radit < Ayu\ndan\nDodi < Raden < Ayu\nKarena Ayu harus berada setelah Radit dan Raden, Ayu pasti berada pada posisi terakhir.\nContoh susunan:\nLili - Radit - Dodi - Raden - Ayu\nJadi, peserta yang tampil paling akhir adalah Ayu."
        },
        {
          "teks": "Dodi",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 79 ----- (Part_40 no. 54)
    {
      "soal": "Sebuah toko buah akan menyusun 7 buah ke dalam tiga keranjang berbeda. Keranjang 1 dan 2 berisi maksimal 2 buah, sedangkan keranjang 3 berisi maksimal 3 buah. Buah yang tersedia terdiri atas 2 mangga (M), 2 apel (A), 1 jeruk (J), 1 pisang (P), dan 1 melon (L).\nPenyusunan buah memenuhi ketentuan:\n(1) Dua buah mangga harus berada pada keranjang yang berbeda.\n(2) Buah yang ditempatkan bersama melon tidak boleh memiliki jenis yang sama dengan buah pada keranjang lain.\nPasangan buah yang mungkin berada dalam keranjang 1 adalah...",
      "opsi": [
        {
          "teks": "A dan J",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "M dan A",
          "bobot": 5,
          "pembahasan": "Penyusunan buah memenuhi ketentuan:\n(1) Dua buah mangga harus berada pada keranjang yang berbeda.\n(2) Buah yang ditempatkan bersama melon di keranjang 3 tidak boleh memiliki jenis yang sama dengan buah pada keranjang lain.\nSalah satu susunan yang memenuhi ketentuan:\nKeranjang 3: Melon, Jeruk, dan Pisang\nKeranjang 2: Mangga dan Apel\nKeranjang 1: Mangga dan Apel"
        },
        {
          "teks": "M dan M",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "A dan A",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "J dan P",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 80 ----- (Part_40 no. 55)
    {
      "soal": "Sebuah paket data dikirim dari Server S menuju Server Z melalui beberapa node. Dari S, paket dapat menuju node A atau B. Dari node A, paket dapat diteruskan ke node C atau D, sedangkan dari node B dapat diteruskan ke node E atau D. Selanjutnya, node C meneruskan paket ke F, node D dapat meneruskan paket ke F atau langsung ke Z, sedangkan node E dan F meneruskan paket langsung ke Z.\nJika paket harus melewati minimal 3 node perantara, berapa banyak rute yang dapat digunakan?",
      "opsi": [
        {
          "teks": "2",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "3",
          "bobot": 5,
          "pembahasan": "Jalur rutenya sebagai berikut.\n[gambar:gambar/no80_pembahasan1]\nRute yang memiliki minimal 3 node perantara adalah:\n• S → A → C → F → Z\n• S → A → D → F → Z\n• S → B → D → F → Z\nSementara rute S → A → D → Z, S → B → D → Z, dan S → B → E → Z hanya melewati 2 node perantara sehingga tidak memenuhi syarat.\nJadi, banyak rute yang dapat digunakan adalah 3 rute."
        },
        {
          "teks": "4",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "5",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "6",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 81 ----- (Part_40 no. 56)
    {
      "soal": "Enam peserta mengikuti dua tahap simulasi kendali lalu lintas udara. Nilai mereka ditunjukkan pada tabel berikut.[tabel:Peserta|Tahap I|Tahap II//Adit|72|82//Bima|78|84//Celine|80|83//Dito|69|81//Elma|76|85//Faris|74|80]Peserta dapat mengikuti tahap berikutnya apabila nilai Tahap II minimal 80 dan mengalami peningkatan nilai minimal 5 poin dari Tahap I. Peserta yang lolos kemudian diprioritaskan berdasarkan besar peningkatan nilainya, dari yang tertinggi hingga terendah. Tiga peserta dengan prioritas tertinggi adalah ...",
      "opsi": [
        {
          "teks": "Dito – Adit – Elma",
          "bobot": 5,
          "pembahasan": "Syarat kelolosan:\n• Tahap II ≥ 80\n• Peningkatan ≥ 5 poin[tabel:Peserta|Tahap I|Tahap II|Peningkatan|Lolos/ Tidak Lolos//Adit|72|82|+10|Lolos//Bima|78|84|+6|Lolos//Celine|80|83|+3|Peningkatan < 5, Tidak Lolos//Dito|69|81|+12|Lolos//Elma|76|85|+9|Lolos//Faris|74|80|+6|Lolos]Urutkan peserta yang lolos berdasarkan peningkatan terbesar:\n1. Dito → +12\n2. Adit → +10\n3. Elma → +9\n4. Bima → +6\n5. Faris → +6\nJadi, tiga peserta dengan prioritas tertinggi adalah Dito, Adit, dan Elma."
        },
        {
          "teks": "Adit – Elma – Bima",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Dito – Elma – Adit",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Elma – Bima – Faris",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Adit – Dito – Bima",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 106 ----- (Part_41 no. 31)
    {
      "soal": "Argumen 1: Perluasan area ruang terbuka hijau menjadi salah satu cara untuk meningkatkan kualitas udara di perkotaan.\nArgumen 2: Pengendalian pencemaran udara di perkotaan perlu didukung oleh penggunaan teknologi ramah lingkungan.\nFakta di lapangan: Sejumlah industri yang menerapkan teknologi penyaring emisi mampu mengurangi jumlah polutan yang dilepaskan ke udara, sehingga kualitas udara di lingkungan sekitarnya menjadi lebih baik.\nSimpulan mengenai fakta tersebut adalah...",
      "opsi": [
        {
          "teks": "Memperkuat argumen 1",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Memperkuat argumen 2",
          "bobot": 5,
          "pembahasan": "Fakta tersebut menunjukkan bahwa penggunaan teknologi ramah lingkungan, khususnya penyaring emisi, berperan dalam mengurangi pencemaran udara. Hal ini memperkuat argumen 2 bahwa pengendalian pencemaran udara perlu disertai penerapan teknologi ramah lingkungan."
        },
        {
          "teks": "Memperlemah argumen 1",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Memperlemah argumen 2",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Argumen tidak relevan dengan argumen 1 atau 2",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 107 ----- (Part_41 no. 32)
    {
      "soal": "Dalam pengelolaan kantin sekolah, semua makanan yang memenuhi standar gizi sekolah merupakan makanan yang telah melalui pemeriksaan kandungan bahan.\nSemua makanan yang telah melalui pemeriksaan kandungan bahan diperbolehkan untuk dijual di kantin sekolah.\nKesimpulan:\n1. Semua makanan yang memenuhi standar gizi sekolah diperbolehkan untuk dijual di kantin sekolah.\n2. Semua makanan yang diperbolehkan untuk dijual di kantin sekolah memenuhi standar gizi sekolah.",
      "opsi": [
        {
          "teks": "Hanya kesimpulan (1) yang tepat",
          "bobot": 5,
          "pembahasan": "Diketahui bahwa semua makanan yang memenuhi standar gizi telah melalui pemeriksaan kandungan bahan. Selanjutnya, semua makanan yang telah melalui pemeriksaan kandungan bahan tersebut diperbolehkan dijual di kantin. Jadi, semua makanan yang memenuhi standar gizi pasti diperbolehkan dijual, sehingga kesimpulan (1) tepat. Namun, makanan yang diperbolehkan dijual belum tentu semuanya memenuhi standar gizi karena tidak ada informasi yang menyatakan bahwa hubungan tersebut berlaku sebaliknya. Jadi, kesimpulan (2) tidak tepat."
        },
        {
          "teks": "Hanya kesimpulan (2) yang tepat",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Kesimpulan (1) dan (2) tidak relevan",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Kesimpulan (1) dan (2) tepat",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Baik kesimpulan (1) maupun (2) tidak ada yang tepat",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 108 ----- (Part_41 no. 33)
    {
      "soal": "Olahraga secara rutin dapat membantu menjaga kebugaran tubuh karena aktivitas fisik dapat meningkatkan daya tahan tubuh. Oleh karena itu, semakin sering seseorang berolahraga, semakin baik tingkat kebugarannya.\nManakah pernyataan berikut yang MEMPERLEMAH pernyataan di atas?",
      "opsi": [
        {
          "teks": "Olahraga secara rutin dapat membantu meningkatkan kekuatan dan daya tahan tubuh.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Orang yang berolahraga secara rutin memiliki tingkat kebugaran yang tidak lebih baik dibandingkan orang yang jarang berolahraga.",
          "bobot": 5,
          "pembahasan": "Pernyataan pada soal menyebutkan bahwa semakin sering seseorang berolahraga, semakin baik tingkat kebugarannya. Jawaban yang tepat menunjukkan bahwa orang yang berolahraga secara rutin tidak memiliki tingkat kebugaran yang lebih baik dibandingkan orang yang jarang berolahraga. Hal ini bertentangan dengan teks pada soal, sehingga memperlemah pernyataan tersebut. Sementara itu, pernyataan lainnya justru mendukung manfaat olahraga terhadap kebugaran dan kesehatan."
        },
        {
          "teks": "Aktivitas fisik secara teratur dapat membantu menjaga kesehatan tubuh.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Berbagai jenis olahraga dapat dilakukan untuk meningkatkan kebugaran.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Menjaga pola hidup aktif merupakan salah satu cara untuk mempertahankan kebugaran tubuh.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 109 ----- (Part_41 no. 34)
    {
      "soal": "Semua pelanggan yang memesan kopi di Kafe Senja mendapatkan nomor antrean. Semua pelanggan yang mendapatkan nomor antrean menunggu pesanan di area tunggu.\nKesimpulan dari kedua premis di atas adalah...",
      "opsi": [
        {
          "teks": "Sebagian pelanggan yang memesan kopi di Kafe Senja tidak menunggu di area tunggu.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Semua pelanggan yang menunggu di area tunggu tidak memesan kopi.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Semua pelanggan yang memesan kopi di Kafe Senja menunggu pesanan di area tunggu.",
          "bobot": 5,
          "pembahasan": "Diketahui bahwa semua pelanggan yang memesan kopi mendapatkan nomor antrean. Premis kedua menyebutkan, semua pelanggan yang mendapatkan nomor antrean menunggu pesanan di area tunggu. Jadi, pelanggan yang memesan kopi di Kafe Senja juga pasti menunggu pesanan di area tunggu."
        },
        {
          "teks": "Sebagian pelanggan yang mendapatkan nomor antrean tidak memesan kopi.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Semua pelanggan yang menunggu di area tunggu memesan kopi di Kafe Senja.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 110 ----- (Part_41 no. 35)
    {
      "soal": "MEDIASI : KONFLIK =...",
      "opsi": [
        {
          "teks": "Konsultasi : Masalah",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Somasi : Hukum",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Negosiasi : Kesepakatan",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Klarifikasi : Kesalahpahaman",
          "bobot": 5,
          "pembahasan": "Mediasi adalah tindakan menghadirkan pihak ketiga sebagai penengah untuk menyelesaikan konflik (agar tercipta perdamaian tanpa kekerasan). Begitu pula, klarifikasi merupakan tindakan memberikan penjelasan secara terbuka untuk menyelesaikan kesalahpahaman (agar tercipta informasi yang terang dan tidak simpang siur)."
        },
        {
          "teks": "Provokasi : Kemarahan",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 111 ----- (Part_41 no. 36)
    {
      "soal": "Fotografer mengatur intensitas cahaya gelap dan terang untuk menyeimbangkan kontras foto.\nHubungan ini sama dengan...",
      "opsi": [
        {
          "teks": "Pelukis mencampur cat merah dan kuning untuk menghasilkan warna oranye.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Sopir menginjak pedal gas dan rem untuk mengendalikan laju kendaraan.",
          "bobot": 5,
          "pembahasan": "Cahaya gelap dan terang merupakan dua komponen yang sifatnya saling berbeda atau berlawanan yang diatur fotografer untuk menyeimbangkan kontras foto. Hal yang sama terdapat pada pedal gas dan rem, yaitu dua komponen yang sifatnya saling berbeda atau berlawanan yang diinjak sopir untuk mengendalikan laju kendaraan."
        },
        {
          "teks": "Pekerja menyusun batu bata dan semen untuk mendirikan tembok rumah.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Penjahit menggabungkan kain katun dan sutra untuk membuat gaun pesta.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Guru memberikan soal ujian dan kuis untuk mengevaluasi kemampuan siswa.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 112 ----- (Part_41 no. 53)
    {
      "soal": "Dalam sebuah festival, lima film pendek akan diputar. Setiap film memiliki genre sebagai berikut.\n[tabel:Film|Genre//Senja|Drama//Ruang|Drama//Aksara|Komedi//Jejak|Komedi//Langit|Dokumenter]\nUrutan pemutaran film mengikuti ketentuan berikut.\n(1) Film pada urutan kedua dan keempat memiliki genre yang sama.\n(2) Film Aksara diputar pada urutan kedua.\n(3) Film Jejak diputar tepat setelah Senja dan sebelum Langit.\nUrutan pemutaran film yang tepat adalah ....",
      "opsi": [
        {
          "teks": "Senja – Aksara – Ruang – Jejak – Langit",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Ruang – Aksara – Senja – Jejak – Langit",
          "bobot": 5,
          "pembahasan": "Aksara berada pada urutan kedua dan bergenre komedi. Karena film pada urutan kedua dan keempat harus memiliki genre yang sama, urutan keempat juga harus ditempati film bergenre komedi.\nFilm komedi selain Aksara adalah Jejak, sehingga Jejak berada pada urutan keempat.\nJejak diputar tepat setelah Senja, maka Senja berada pada urutan ketiga. Jejak juga diputar sebelum Langit, sehingga Langit berada pada urutan kelima. Film yang tersisa, yaitu Ruang, berada pada urutan pertama.\nJadi urutannya adalah:\n[tabel:Urutan|Film|Genre//1|Ruang|Drama//2|Aksara|Komedi//3|Senja|Drama//4|Jejak|Komedi//5|Langit|Dokumenter]\nRuang – Aksara – Senja – Jejak – Langit"
        },
        {
          "teks": "Ruang – Aksara – Jejak – Senja – Langit",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Senja – Aksara – Jejak – Ruang – Langit",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Langit – Aksara – Senja – Jejak – Ruang",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 113 ----- (Part_41 no. 54)
    {
      "soal": "Enam anggota komunitas, yaitu Laut, Kinan, Sunu, Daniel, Alex, dan Naratama, duduk mengelilingi sebuah meja bundar dengan posisi menghadap ke tengah.\nDiketahui bahwa:\n(1) Laut duduk berhadapan dengan Daniel.\n(2) Sunu duduk tepat di antara Daniel dan Alex.\nJika Kinan duduk tepat di sebelah kanan Laut, pernyataan berikut yang benar adalah ....",
      "opsi": [
        {
          "teks": "Naratama duduk berhadapan dengan Daniel.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Alex duduk tepat di sebelah kanan Daniel.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Laut duduk bersebelahan dengan Sunu.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Kinan duduk berseberangan dengan Sunu.",
          "bobot": 5,
          "pembahasan": "Informasi yang diberikan:\n(1) Laut duduk berhadapan dengan Daniel.\n(2) Sunu duduk tepat di antara Daniel dan Alex.\n(3) Kinan duduk tepat di sebelah kanan Laut.\nSusunannya menjadi:\n[gambar:gambar/no113_pembahasan1]\nKemudian sesuaikan dengan tiap pernyataan.\n• Naratama duduk berhadapan dengan Daniel. (Salah)\n• Alex duduk tepat di sebelah kanan Daniel. (Salah)\n• Laut duduk bersebelahan dengan Sunu. (Salah)\n• Kinan duduk berseberangan dengan Sunu. (Benar)\n• Naratama duduk bersebelahan dengan Alex. (Salah)"
        },
        {
          "teks": "Naratama duduk bersebelahan dengan Alex.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 114 ----- (Part_41 no. 55)
    {
      "soal": "Dalam pengamatan geologi, ditemukan lima lapisan batuan, yaitu Andesit, Breksi, Kapur, Serpih, dan Konglomerat. Lapisan tersebut terbentuk pada waktu yang berbeda.\nDiketahui bahwa:\n(1) Lapisan Breksi terbentuk lebih dahulu daripada lapisan Kapur.\n(2) Lapisan Kapur terbentuk lebih dahulu daripada lapisan Serpih.\n(3) Lapisan Andesit terbentuk lebih dahulu daripada lapisan Konglomerat.\n(4) Lapisan Konglomerat terbentuk lebih dahulu daripada lapisan Serpih.\nLapisan batuan manakah yang terbentuk paling akhir?",
      "opsi": [
        {
          "teks": "Andesit",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Breksi",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Kapur",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Serpih",
          "bobot": 5,
          "pembahasan": "Informasi yang diberikan:\n(1) Lapisan Breksi terbentuk lebih dahulu daripada lapisan Kapur.\n(2) Lapisan Kapur terbentuk lebih dahulu daripada lapisan Serpih.\n(3) Lapisan Andesit terbentuk lebih dahulu daripada lapisan Konglomerat.\n(4) Lapisan Konglomerat terbentuk lebih dahulu daripada lapisan Serpih.\nDari ketentuan diperoleh:\nBreksi < Kapur < Serpih\ndan\nAndesit < Konglomerat < Serpih\nLapisan Serpih terbentuk setelah Kapur dan Konglomerat.\nSementara itu, Kapur terbentuk setelah Breksi dan Konglomerat terbentuk setelah Andesit.\nDengan demikian, seluruh lapisan lainnya terbentuk sebelum Serpih, sehingga Serpih pasti terbentuk paling akhir.\n[gambar:gambar/no114_pembahasan1]\nJadi, lapisan batuan yang terbentuk paling akhir adalah Serpih."
        },
        {
          "teks": "Konglomerat",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 141 ----- (Tryout SKD 2026 no. 31)
    {
      "soal": "Berdasarkan catatan petugas gedung, sebagian kendaraan yang diparkir di area parkir atap merupakan kendaraan dinas. Seluruh kendaraan dinas yang diparkir di gedung tersebut menggunakan tarif langganan bulanan.\nManakah simpulan yang paling tepat berdasarkan premis-premis di atas?",
      "opsi": [
        {
          "teks": "Seluruh kendaraan yang diparkir di area parkir atap menggunakan tarif langganan bulanan.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Sebagian kendaraan yang menggunakan tarif langganan bulanan di gedung tersebut bukan kendaraan dinas.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Sebagian kendaraan yang diparkir di area parkir atap menggunakan tarif langganan bulanan.",
          "bobot": 5,
          "pembahasan": "Ada kendaraan dinas yang diparkir di area parkir atap. Setiap kendaraan dinas yang diparkir di gedung tersebut menggunakan tarif langganan bulanan. Jadi, sebagian kendaraan yang diparkir di area parkir atap menggunakan tarif langganan bulanan."
        },
        {
          "teks": "Seluruh kendaraan yang menggunakan tarif langganan bulanan diparkir di area parkir atap.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Sebagian kendaraan di area parkir atap menggunakan tarif parkir harian.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 142 ----- (Tryout SKD 2026 no. 32)
    {
      "soal": "Tidak semua pengurus dewan kesenian daerah di Kabupaten Giri telah mengikuti sertifikasi pelaku seni tradisi. Hanya orang yang telah mengikuti sertifikasi tersebut yang memperoleh rekomendasi dinas kebudayaan. Seluruh penerima hibah peralatan pentas tahun ini telah memperoleh rekomendasi dinas kebudayaan.\nManakah simpulan yang paling tepat berdasarkan premis-premis di atas?",
      "opsi": [
        {
          "teks": "Seluruh pengurus dewan kesenian Kabupaten Giri bukan penerima hibah peralatan pentas tahun ini.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Sebagian pengurus dewan kesenian Kabupaten Giri bukan penerima hibah peralatan pentas tahun ini.",
          "bobot": 5,
          "pembahasan": "Ada pengurus dewan kesenian di Kabupaten Giri yang belum mengikuti sertifikasi. Pengurus tersebut tidak memperoleh rekomendasi karena rekomendasi hanya diberikan kepada orang yang sudah mengikuti sertifikasi. Karena semua penerima hibah tahun ini memperoleh rekomendasi, pengurus tersebut bukan penerima hibah."
        },
        {
          "teks": "Seluruh peserta sertifikasi pelaku seni tradisi merupakan penerima hibah peralatan pentas tahun ini.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Sebagian pengurus dewan kesenian Kabupaten Giri menerima hibah peralatan pentas tahun ini.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Setiap orang yang bukan penerima hibah peralatan pentas belum mengikuti sertifikasi pelaku seni tradisi.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 143 ----- (Tryout SKD 2026 no. 33)
    {
      "soal": "Seluruh layanan pengaduan berbasis aplikasi pada suatu pemerintah daerah menerapkan prinsip keterbukaan informasi. Setiap layanan yang menerapkan keterbukaan informasi memungkinkan warga memantau tindak lanjut pengaduan. Layanan yang menerapkan keterbukaan informasi sekaligus memungkinkan pemantauan tindak lanjut pengaduan memperkuat partisipasi warga. Manakah simpulan yang paling tepat berdasarkan premis-premis di atas?",
      "opsi": [
        {
          "teks": "Hanya layanan pengaduan berbasis aplikasi yang menerapkan keterbukaan informasi kepada warga.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Seluruh layanan yang memperkuat partisipasi warga merupakan layanan pengaduan berbasis aplikasi.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Seluruh layanan yang memungkinkan pemantauan pengaduan pasti merupakan layanan pengaduan berbasis aplikasi.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Setiap layanan yang tidak memungkinkan pemantauan pengaduan tidak memperkuat partisipasi warga.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Seluruh layanan pengaduan berbasis aplikasi pada pemerintah daerah tersebut memperkuat partisipasi warga.",
          "bobot": 5,
          "pembahasan": "Layanan pengaduan berbasis aplikasi tersebut menerapkan keterbukaan informasi, sehingga juga memungkinkan warga memantau tindak lanjut pengaduan. Kedua karakteristik ini memenuhi kondisi yang dinyatakan pada premis terakhir. Jadi, seluruh layanan pengaduan berbasis aplikasi tersebut memperkuat partisipasi warga."
        }
      ]
    },
    // ----- No. 144 ----- (Tryout SKD 2026 no. 34)
    {
      "soal": "Sejumlah peserta seminar di Sidoarum mengalami mual dan muntah setelah makan siang. Uji laboratorium menunjukkan jumlah bakteri pada sisa nasi kotak melebihi batas aman. Panitia yang menyantap hidangan yang sama juga mengeluh, meski sudah sarapan sebelum acara, berbeda dari sebagian peserta yang berangkat sejak subuh.\nApa penyebab paling tepat dari keluhan para peserta seminar tersebut?",
      "opsi": [
        {
          "teks": "Peserta yang berangkat sejak subuh tanpa sarapan terlebih dahulu.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Udara di dalam aula yang terlalu panas dan pengap.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Kontaminasi bakteri pada nasi kotak yang disajikan panitia.",
          "bobot": 5,
          "pembahasan": "Keluhan terjadi pada peserta maupun panitia yang menyantap hidangan yang sama meskipun kebiasaan sarapan mereka berbeda. Jumlah bakteri yang melampaui batas aman pada sisa nasi kotak menguatkan dugaan bahwa makanan tersebut merupakan sumber keluhan bersama."
        },
        {
          "teks": "Jenis lauk yang terlalu pedas bagi sebagian peserta seminar.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Daya tahan tubuh peserta yang menurun akibat perjalanan jauh.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 145 ----- (Tryout SKD 2026 no. 35)
    {
      "soal": "Pelibatan warga dalam musyawarah perencanaan pembangunan membuat warga ikut menentukan fasilitas yang dibangun di desanya. Fasilitas yang dipilih sendiri menumbuhkan rasa memiliki sehingga warga terdorong untuk ikut merawatnya. Camat Wanareja menyatakan bahwa pelibatan warga dalam perencanaan pembangunan dapat membuat fasilitas desa lebih terawat. Manakah pernyataan yang paling memperkuat argumen tersebut?",
      "opsi": [
        {
          "teks": "Dengan dana perawatan setara, fasilitas usulan warga lebih sering dimanfaatkan daripada fasilitas pilihan aparat desa.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Fasilitas sejenis lebih terawat setelah warga ikut merencanakannya, tanpa penambahan dana perawatan.",
          "bobot": 5,
          "pembahasan": "Fasilitas sejenis menjadi lebih terawat setelah pelibatan warga tanpa penambahan dana perawatan. Temuan itu langsung menguatkan hasil yang diklaim camat. Pemanfaatan fasilitas atau pelaporan kerusakan dapat mendukung mekanisme, tetapi belum menunjukkan fasilitas lebih terawat."
        },
        {
          "teks": "Warga lebih aktif menghadiri musyawarah setelah desa memperbaiki fasilitas yang rusak.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Desa dengan tingkat kehadiran musyawarah tertinggi memiliki fasilitas yang paling baru.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Pada fasilitas sejenis, warga yang terlibat perencanaan lebih sering melaporkan kerusakan kepada aparat desa.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 146 ----- (Tryout SKD 2026 no. 36)
    {
      "soal": "Apotek RSUD Kartini telah mencantumkan jadwal penggunaan pada etiket setiap obat. Saat diminta menjelaskan kembali, sebagian pasien dapat membaca jadwal dengan benar, tetapi keliru memasangkan obat dengan jadwalnya. Mereka biasa mengeluarkan semua strip dari kantong beretiket agar mudah dibawa. Beberapa strip memiliki warna dan ukuran hampir sama. Tindakan mana yang paling tepat untuk mengatasi permasalahan tersebut?",
      "opsi": [
        {
          "teks": "Mencetak jadwal seluruh obat dengan huruf besar pada satu lembar terpisah.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Memberi warna berbeda pada setiap kantong sesuai waktu penggunaan obat.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Meminta pasien mengulang jadwal setiap obat sebelum meninggalkan apotek.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Menempelkan penanda jadwal pada masing-masing strip tanpa menutupi informasi obat.",
          "bobot": 5,
          "pembahasan": "Pasien memahami jadwal ketika membacanya, tetapi kehilangan kaitan antara jadwal dan obat setelah kantong dilepas. Penanda yang tetap melekat pada strip mempertahankan kaitan itu meski kemasannya mirip."
        },
        {
          "teks": "Menambahkan gambar setiap obat pada lembar petunjuk yang dibawa pulang.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 147 ----- (Tryout SKD 2026 no. 37)
    {
      "soal": "Perpustakaan Kota Sentana menyediakan loker pengambilan buku khusus anggota di stasiun, kampus, dan pusat perbelanjaan. Setiap hari rata-rata 75 anggota menggunakan loker di stasiun, 60 di kampus, dan 20 di pusat perbelanjaan. Survei menunjukkan bahwa dari setiap 100 anggota yang melintas, 15 menggunakan loker di stasiun, 20 di kampus, dan 20 di pusat perbelanjaan. Manakah pernyataan yang paling tepat berdasarkan informasi tersebut?",
      "opsi": [
        {
          "teks": "Stasiun memiliki proporsi pengguna tertinggi di antara anggota yang melintas.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Anggota yang melintas di kampus lebih sering menggunakan loker daripada yang melintas di pusat perbelanjaan.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Jumlah pengunjung umum cukup untuk memperkirakan pemakaian loker di setiap lokasi.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Sedikitnya pengambilan di pusat perbelanjaan menunjukkan rendahnya minat anggota di sana.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Proporsi pengguna loker di antara anggota yang melintas sama di kampus dan pusat perbelanjaan.",
          "bobot": 5,
          "pembahasan": "Dari setiap 100 anggota yang melintas, masing-masing 20 menggunakan loker di kampus dan pusat perbelanjaan. Jumlah pengambilan hariannya berbeda, tetapi proporsinya sama."
        }
      ]
    },
    // ----- No. 148 ----- (Tryout SKD 2026 no. 38)
    {
      "soal": "Enam pendonor darah, yaitu Aldi, Bunga, Citra, Danu, Erna, dan Fajar, dijadwalkan pada sesi pagi dan sesi siang. Setiap sesi menggunakan tiga ranjang yang sama, yaitu ranjang 1, ranjang 2, dan ranjang 3, dan setiap ranjang dipakai oleh satu orang pada setiap sesi. Danu dijadwalkan pada sesi siang di ranjang 2. Bunga menggunakan nomor ranjang yang sama dengan Danu, tetapi pada sesi yang berbeda. Erna menggunakan ranjang 3 pada sesi yang sama dengan Bunga. Aldi dan Citra dijadwalkan pada sesi yang sama dengan Danu, dan nomor ranjang Citra lebih besar daripada nomor ranjang Aldi. Siapakah yang menggunakan ranjang 3 pada sesi siang?",
      "opsi": [
        {
          "teks": "Aldi",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Fajar",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Citra",
          "bobot": 5,
          "pembahasan": "Danu berada di ranjang 2 sesi siang. Aldi dan Citra satu sesi dengan Danu, sehingga keduanya mengisi ranjang 1 dan 3 pada sesi siang. Nomor ranjang Citra lebih besar, sehingga Citra di ranjang 3 dan Aldi di ranjang 1.\nErna juga menggunakan ranjang 3, tetapi pada sesi pagi bersama Bunga. Fajar mengisi tempat terakhir, yaitu ranjang 1 sesi pagi.\n[tabel:Sesi|Ranjang 1|Ranjang 2|Ranjang 3//Pagi|Fajar|Bunga|Erna//Siang|Aldi|Danu|Citra]"
        },
        {
          "teks": "Erna",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Bunga",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 149 ----- (Tryout SKD 2026 no. 39)
    {
      "soal": "Pada sebuah festival dongeng, enam pendongeng, yaitu Gita, Hilman, Intan, Jaya, Kartika, dan Laras, akan membawakan enam cerita rakyat dari daerah yang berbeda, yaitu Aceh, Bali, Jambi, Maluku, Papua, dan Riau, secara bergiliran. Diketahui bahwa:\n(1) cerita dari Papua dibawakan tepat sebelum cerita dari Bali;\n(2) Hilman tampil di urutan ketiga dengan membawakan cerita dari Bali;\n(3) Kartika tampil tepat setelah Hilman dengan membawakan cerita dari Maluku;\n(4) Gita tampil di urutan terakhir dengan membawakan cerita dari Riau;\n(5) Intan membawakan cerita dari Aceh;\n(6) Jaya tampil setelah Intan, tetapi sebelum Kartika.\nSiapakah yang membawakan cerita dari Papua?",
      "opsi": [
        {
          "teks": "Jaya",
          "bobot": 5,
          "pembahasan": "Hilman berada di urutan 3, Kartika di urutan 4, dan Gita di urutan 6. Cerita dari Papua dibawakan tepat sebelum cerita dari Bali, sehingga berada di urutan 2.\nJaya tampil setelah Intan dan sebelum Kartika, sedangkan urutan 3 sudah diisi Hilman. Jadi, Intan di urutan 1 dan Jaya di urutan 2. Yang membawakan cerita dari Papua adalah Jaya.\n[tabel:Urutan|1|2|3|4|5|6//Nama|Intan|Jaya|Hilman|Kartika|Laras|Gita//Asal|Aceh|Papua|Bali|Maluku|Jambi|Riau]"
        },
        {
          "teks": "Laras",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Intan",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Hilman",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Kartika",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    },
    // ----- No. 150 ----- (Tryout SKD 2026 no. 40)
    {
      "soal": "Enam atlet dayung, yaitu Mario, Nadia, Oscar, Prita, Rendi, dan Silvi, lolos ke babak final kejuaraan tingkat provinsi. Keenam atlet tersebut berasal dari tiga klub yang berbeda, yaitu Klub Camar, Klub Lumba, dan Klub Pari. Setiap klub diwakili oleh dua atlet. Asal klub para atlet diketahui sebagai berikut.\n(1) Mario dan Prita berasal dari klub yang sama.\n(2) Oscar berasal dari Klub Lumba.\n(3) Nadia bukan atlet dari Klub Camar.\n(4) Rendi bukan atlet dari Klub Pari.\n(5) Rendi dan Silvi berasal dari klub yang berbeda.\nBerdasarkan informasi di atas, manakah pasangan nama atlet dan klub yang paling tepat?",
      "opsi": [
        {
          "teks": "Mario - Pari; Nadia - Lumba; Rendi - Camar",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Nadia - Lumba; Prita - Camar; Silvi - Pari",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Nadia - Pari; Prita - Camar; Silvi - Lumba",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Mario - Pari; Rendi - Lumba; Silvi - Camar",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Mario - Camar; Rendi - Lumba; Silvi - Pari",
          "bobot": 5,
          "pembahasan": "Mario dan Prita mengisi penuh satu klub. Klub tersebut bukan Klub Lumba karena sudah ada Oscar, sehingga pilihannya Klub Pari atau Klub Camar.\nJika Mario dan Prita berasal dari Klub Pari, Nadia harus di Klub Lumba, sehingga Rendi dan Silvi sama-sama di Klub Camar. Hal ini melanggar ketentuan (5).\nJadi, Mario dan Prita berasal dari Klub Camar. Rendi bukan dari Klub Pari, sehingga ia di Klub Lumba, sedangkan Nadia dan Silvi di Klub Pari.\n[tabel:Klub Camar|Klub Lumba|Klub Pari//Mario, Prita|Oscar, Rendi|Nadia, Silvi]"
        }
      ]
    },
    // ----- No. 151 ----- (Tryout SKD 2026 no. 41)
    {
      "soal": "Seorang kurir akan mengantar lima kiriman milik Umar, Vera, Wildan, Yasmin, dan Zidan satu per satu sesuai urutan. Setiap kiriman hanya menggunakan satu jenis layanan, yaitu reguler, kilat, atau kargo.\nUntuk menjawab pertanyaan berikut, gunakan informasi di bawah ini.\n(1) Kiriman milik Wildan merupakan satu-satunya kiriman yang menggunakan layanan kargo.\n(2) Tepat dua kiriman menggunakan layanan kilat, dan keduanya tidak diantar berurutan.\n(3) Kiriman milik Umar diantar setelah kiriman milik Zidan, tetapi sebelum kiriman milik Wildan.\n(4) Kiriman milik Yasmin diantar tepat setelah kiriman yang menggunakan layanan kargo.\n(5) Kiriman milik Vera dan kiriman yang diantar tepat sebelum kiriman milik Vera sama-sama menggunakan layanan reguler.\nManakah pernyataan berikut yang pasti benar?",
      "opsi": [
        {
          "teks": "Kiriman milik Umar diantar pada urutan kedua dengan layanan reguler.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Kiriman milik Yasmin diantar pada urutan terakhir dengan layanan kilat.",
          "bobot": 5,
          "pembahasan": "Urutannya adalah Zidan, Umar, Wildan, lalu Yasmin tepat setelah Wildan. Wildan memakai kargo dan dua kiriman memakai kilat, sehingga dua kiriman lainnya reguler, yaitu milik Vera dan kiriman tepat sebelum Vera.\nVera tidak diantar pertama karena ada kiriman sebelumnya. Jika Vera diantar terakhir setelah Yasmin, layanan kilat dipakai Zidan dan Umar yang berurutan, padahal hal itu dilarang. Jadi, Vera diantar tepat setelah Zidan atau tepat setelah Umar.\n[tabel:Susunan|1|2|3|4|5//Pertama|Zidan (reguler)|Vera (reguler)|Umar (kilat)|Wildan (kargo)|Yasmin (kilat)//Kedua|Zidan (kilat)|Umar (reguler)|Vera (reguler)|Wildan (kargo)|Yasmin (kilat)]\nPada kedua susunan, kiriman milik Yasmin selalu diantar terakhir dengan layanan kilat. Pernyataan lain hanya benar pada salah satu susunan."
        },
        {
          "teks": "Kiriman milik Zidan diantar pada urutan pertama dengan layanan kilat.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Kiriman milik Vera diantar pada urutan kedua dengan layanan reguler.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        },
        {
          "teks": "Kiriman milik Umar diantar pada urutan ketiga dengan layanan kilat.",
          "bobot": 0,
          "pembahasan": "Bukan kunci jawaban. Lihat pembahasan pada opsi kunci jawaban."
        }
      ]
    }
  ]
};
