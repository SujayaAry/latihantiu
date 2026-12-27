/* ===== BANK SOAL: KEMAMPUAN VERBAL (20 soal) =====
   Sumber: Try_Out_SKD_CASN_2027_Part_7.docx dan Part_39.docx (nomor soal dan gambar mengikuti urutan file js: verbal, numerik, figural).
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
    }
  ]
};
