export const materiPembelajaran = [
  {
    id: 'bruto',
    nomor: '01',
    nama: 'Bruto',
    simbol: '📦',
    pengertian:
      'Bruto adalah berat keseluruhan suatu barang beserta kemasannya.',

    pengantar:
      'Ketika membeli suatu produk yang masih berada di dalam kemasan, berat yang ditunjukkan oleh timbangan mencakup berat isi sekaligus berat pembungkusnya. Berat keseluruhan tersebut disebut bruto.',

    penjelasan:
      'Dalam kehidupan sehari-hari, bruto dapat ditemukan pada kegiatan perdagangan, pengiriman barang, dan proses penimbangan produk. Misalnya, ketika sebuah karung berisi beras ditimbang, hasil penimbangan tersebut merupakan gabungan antara berat beras dan berat karung.',

    karakteristik: [
      'Mencakup berat isi barang dan berat kemasannya.',
      'Memiliki nilai yang lebih besar daripada netto jika kemasan memiliki berat.',
      'Dapat digunakan untuk menentukan berat keseluruhan produk.',
    ],

    rumus: 'Bruto = Netto + Tara',

    rumusTambahan: [
      'Netto = Bruto − Tara',
      'Tara = Bruto − Netto',
    ],

    contoh:
      'Sebuah kaleng berisi biskuit ditimbang bersama kemasannya. Berat seluruhnya merupakan bruto.',

    contohPerhitungan: {
      soal:
        'Sebuah kotak berisi makanan memiliki berat bersih 8 kg. Berat kotak kosong adalah 0,5 kg. Berapakah bruto kotak tersebut?',

      diketahui: [
        'Netto = 8 kg',
        'Tara = 0,5 kg',
      ],

      ditanya: 'Bruto = ...?',

      penyelesaian: [
        'Bruto = Netto + Tara',
        'Bruto = 8 + 0,5',
        'Bruto = 8,5 kg',
      ],

      jawaban: 'Jadi, bruto kotak tersebut adalah 8,5 kg.',
    },

    penerapan: [
      'Menentukan berat total paket sebelum dikirim.',
      'Menghitung berat produk beserta kemasannya.',
      'Menentukan berat keseluruhan barang dalam kegiatan perdagangan.',
    ],

    kesalahanUmum: [
      'Menganggap bruto hanya sebagai berat isi barang.',
      'Mengurangi tara dari netto ketika seharusnya menjumlahkannya.',
      'Tidak memperhatikan kesamaan satuan berat.',
    ],

    ringkasan:
      'Bruto merupakan berat keseluruhan barang yang terdiri atas netto dan tara.',
  },

  {
    id: 'tara',
    nomor: '02',
    nama: 'Tara',
    simbol: '🛍️',
    pengertian:
      'Tara adalah berat kemasan atau wadah yang digunakan untuk membungkus suatu barang.',

    pengantar:
      'Setiap produk yang dikemas memiliki wadah atau pembungkus. Kemasan tersebut juga mempunyai berat. Berat kemasan inilah yang disebut tara.',

    penjelasan:
      'Tara perlu diperhatikan agar berat isi barang dapat diketahui secara tepat. Dalam kegiatan perdagangan, berat kemasan tidak boleh dianggap sebagai bagian dari berat bersih produk. Tara dapat dinyatakan dalam satuan kilogram, gram, atau persentase terhadap bruto.',

    karakteristik: [
      'Merupakan berat wadah atau kemasan barang.',
      'Tidak termasuk ke dalam berat bersih isi produk.',
      'Dapat dihitung melalui selisih antara bruto dan netto.',
      'Dapat dinyatakan dalam bentuk berat maupun persentase.',
    ],

    rumus: 'Tara = Bruto − Netto',

    rumusTambahan: [
      'Bruto = Netto + Tara',
      'Persentase Tara = (Tara / Bruto) × 100%',
      'Tara = Persentase Tara × Bruto',
    ],

    contoh:
      'Berat karung kosong yang digunakan untuk membungkus beras merupakan tara.',

    contohPerhitungan: {
      soal:
        'Sebuah karung berisi beras memiliki bruto 20 kg. Jika netto beras adalah 19,5 kg, berapakah tara karung tersebut?',

      diketahui: [
        'Bruto = 20 kg',
        'Netto = 19,5 kg',
      ],

      ditanya: 'Tara = ...?',

      penyelesaian: [
        'Tara = Bruto − Netto',
        'Tara = 20 − 19,5',
        'Tara = 0,5 kg',
      ],

      jawaban: 'Jadi, tara karung tersebut adalah 0,5 kg.',
    },

    persentase: {
      soal:
        'Sebuah produk memiliki bruto 20 kg dan persentase tara sebesar 2,5%. Tentukan berat tara produk tersebut.',

      diketahui: [
        'Bruto = 20 kg',
        'Persentase tara = 2,5%',
      ],

      ditanya: 'Tara = ...?',

      penyelesaian: [
        'Tara = Persentase Tara × Bruto',
        'Tara = 2,5/100 × 20',
        'Tara = 0,025 × 20',
        'Tara = 0,5 kg',
      ],

      jawaban: 'Jadi, berat tara produk tersebut adalah 0,5 kg.',
    },

    penerapan: [
      'Menentukan berat kemasan dalam kegiatan pengemasan produk.',
      'Menghitung berat wadah dalam proses perdagangan.',
      'Memisahkan berat isi produk dari berat pembungkusnya.',
    ],

    kesalahanUmum: [
      'Menganggap tara sebagai berat bersih barang.',
      'Menghitung persentase tara menggunakan netto sebagai penyebut.',
      'Lupa mengubah persentase menjadi bentuk desimal atau pecahan.',
    ],

    ringkasan:
      'Tara merupakan berat kemasan yang dapat diperoleh dari selisih bruto dan netto.',
  },

  {
    id: 'netto',
    nomor: '03',
    nama: 'Netto',
    simbol: '⚖️',
    pengertian:
      'Netto adalah berat bersih isi suatu barang tanpa memperhitungkan berat kemasannya.',

    pengantar:
      'Ketika membeli suatu produk, konsumen biasanya ingin mengetahui berat isi produk yang sebenarnya. Berat isi tanpa kemasan tersebut disebut netto.',

    penjelasan:
      'Netto menunjukkan berat bersih barang yang dapat digunakan atau dikonsumsi. Informasi netto biasanya tercantum pada label kemasan produk, seperti makanan, minuman, beras, dan berbagai produk kebutuhan sehari-hari.',

    karakteristik: [
      'Hanya mencakup berat isi barang.',
      'Tidak memperhitungkan berat kemasan atau wadah.',
      'Diperoleh dari selisih antara bruto dan tara.',
      'Biasanya dicantumkan pada label produk.',
    ],

    rumus: 'Netto = Bruto − Tara',

    rumusTambahan: [
      'Bruto = Netto + Tara',
      'Tara = Bruto − Netto',
    ],

    contoh:
      'Informasi berat bersih 500 gram pada kemasan makanan menunjukkan netto produk tersebut.',

    contohPerhitungan: {
      soal:
        'Sebuah kaleng memiliki berat keseluruhan 5 kg. Berat kaleng kosong adalah 0,2 kg. Berapakah netto isi kaleng tersebut?',

      diketahui: [
        'Bruto = 5 kg',
        'Tara = 0,2 kg',
      ],

      ditanya: 'Netto = ...?',

      penyelesaian: [
        'Netto = Bruto − Tara',
        'Netto = 5 − 0,2',
        'Netto = 4,8 kg',
      ],

      jawaban: 'Jadi, netto isi kaleng tersebut adalah 4,8 kg.',
    },

    penerapan: [
      'Mengetahui berat bersih makanan dalam kemasan.',
      'Membandingkan isi bersih produk sebelum membeli.',
      'Menghitung jumlah barang berdasarkan berat isinya.',
    ],

    kesalahanUmum: [
      'Menambahkan tara pada bruto ketika mencari netto.',
      'Menganggap berat kemasan termasuk dalam netto.',
      'Tidak menyamakan satuan berat sebelum melakukan perhitungan.',
    ],

    ringkasan:
      'Netto merupakan berat bersih isi barang yang diperoleh dari bruto dikurangi tara.',
  },
]