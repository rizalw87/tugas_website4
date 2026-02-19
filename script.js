/* ============================================
   EXPLORE OUTBOUND - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  // ============ PRELOADER ============
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', function () {
      setTimeout(() => {
        preloader.classList.add('hidden');
      }, 800);
    });
    // Fallback: hide after 3s
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 3000);
  }

  // ============ HEADER SCROLL ============
  const header = document.querySelector('.header');
  function handleHeaderScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll();

  // ============ MOBILE MENU ============
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function () {
      this.classList.toggle('active');
      navMenu.classList.toggle('active');
      document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking nav links
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ============ BACK TO TOP ============
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============ SCROLL ANIMATIONS ============
  const animatedElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach(el => observer.observe(el));

  // ============ COUNTER ANIMATION ============
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const countTo = parseInt(target.getAttribute('data-count'));
        const suffix = target.getAttribute('data-suffix') || '';
        let current = 0;
        const increment = countTo / 60;
        const timer = setInterval(() => {
          current += increment;
          if (current >= countTo) {
            target.textContent = countTo + suffix;
            clearInterval(timer);
          } else {
            target.textContent = Math.floor(current) + suffix;
          }
        }, 25);
        counterObserver.unobserve(target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  // ============ GALLERY LIGHTBOX ============
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.querySelector('.lightbox-close');

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function () {
      const img = this.querySelector('img');
      const caption = this.querySelector('.gallery-overlay span');
      if (lightbox && lightboxImg) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        if (lightboxCaption && caption) {
          lightboxCaption.textContent = caption.textContent;
        }
        lightbox.classList.add('show');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  function closeLightbox() {
    if (lightbox) {
      lightbox.classList.remove('show');
      document.body.style.overflow = '';
    }
  }

  // ============ BLOG DETAIL MODAL ============
  const blogOverlay = document.getElementById('blog-modal-overlay');
  const blogModal = document.getElementById('blog-modal');

  // Blog detail data
  const blogData = {
    1: {
      category: 'Tips Outbound',
      date: '15 Feb 2026',
      author: 'Admin Explore',
      readTime: '8 min read',
      title: '10 Tips Memilih Paket Outbound yang Tepat untuk Tim Anda',
      img: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80',
      content: `
        <p>Memilih paket outbound yang tepat untuk tim Anda adalah langkah penting untuk memastikan kegiatan berjalan lancar dan memberikan dampak positif bagi organisasi. Berikut adalah 10 tips yang akan membantu Anda membuat keputusan terbaik.</p>
        
        <h2>1. Tentukan Tujuan Kegiatan</h2>
        <p>Sebelum memilih paket outbound, tentukan terlebih dahulu tujuan utama kegiatan. Apakah untuk meningkatkan kekompakan tim, mengembangkan leadership, atau sekadar refreshing? Tujuan yang jelas akan membantu Anda memilih paket yang paling sesuai.</p>
        
        <h2>2. Kenali Profil Peserta</h2>
        <p>Perhatikan usia, kondisi fisik, dan preferensi peserta. Kegiatan outbound yang menyenangkan untuk anak muda mungkin tidak cocok untuk peserta yang lebih senior. Pastikan aktivitas dapat dinikmati oleh semua peserta.</p>
        
        <h2>3. Sesuaikan dengan Budget</h2>
        <p>Tentukan anggaran yang tersedia dan cari paket yang memberikan value terbaik. Jangan hanya tergiur harga murah, pastikan fasilitas dan kualitas pelayanan sesuai dengan kebutuhan Anda.</p>
        
        <h2>4. Perhatikan Lokasi</h2>
        <p>Lokasi outbound sangat berpengaruh pada keseluruhan pengalaman. Batu, Malang menawarkan pemandangan alam yang indah dengan udara sejuk yang cocok untuk berbagai aktivitas outdoor. Pilih lokasi yang mudah diakses namun tetap memberikan suasana alam yang menyegarkan.</p>
        
        <h2>5. Cek Keamanan dan Keselamatan</h2>
        <p>Pastikan provider outbound memiliki standar keamanan yang baik. Periksa kelengkapan alat safety, sertifikasi instruktur, dan prosedur keselamatan yang diterapkan.</p>
        
        <blockquote>"Kegiatan outbound yang baik tidak hanya menyenangkan, tetapi juga aman dan memberikan pembelajaran bermakna bagi seluruh peserta." — Tim Explore Outbound</blockquote>
        
        <h2>6. Periksa Portofolio dan Testimoni</h2>
        <p>Lihat dokumentasi kegiatan sebelumnya dan baca testimoni dari klien yang sudah pernah menggunakan jasa mereka. Ini akan memberikan gambaran kualitas layanan yang akan Anda terima.</p>
        
        <h2>7. Tanyakan Tentang Customisasi</h2>
        <p>Provider outbound yang baik biasanya menawarkan fleksibilitas untuk menyesuaikan program dengan kebutuhan spesifik organisasi Anda. Tanyakan apakah bisa melakukan custom games atau tema tertentu.</p>
        
        <h2>8. Perhatikan Fasilitas Pendukung</h2>
        <p>Selain aktivitas utama, perhatikan fasilitas pendukung seperti tempat istirahat, toilet, musholla, dan area parkir. Fasilitas yang memadai akan membuat peserta lebih nyaman.</p>
        
        <h2>9. Evaluasi Tim Fasilitator</h2>
        <p>Kualitas fasilitator sangat menentukan keberhasilan kegiatan outbound. Pastikan fasilitator berpengalaman, komunikatif, dan mampu menghidupkan suasana.</p>
        
        <h2>10. Rencanakan dari Jauh Hari</h2>
        <p>Booking jauh hari sebelumnya untuk mendapatkan tanggal dan paket terbaik. Perencanaan yang matang juga memungkinkan koordinasi yang lebih baik antara tim Anda dan provider outbound.</p>
        
        <h3>Kesimpulan</h3>
        <p>Dengan mengikuti 10 tips di atas, Anda dapat memilih paket outbound yang tepat dan memastikan kegiatan berjalan dengan sukses. Jangan ragu untuk berkonsultasi dengan tim kami di Explore Outbound untuk mendapatkan rekomendasi paket terbaik sesuai kebutuhan organisasi Anda.</p>
      `
    },
    2: {
      category: 'Destinasi',
      date: '12 Feb 2026',
      author: 'Admin Explore',
      readTime: '6 min read',
      title: 'Keindahan Alam Batu Malang: Destinasi Terbaik untuk Outbound',
      img: 'https://images.unsplash.com/photo-1501554728187-ce583db33af7?w=800&q=80',
      content: `
        <p>Batu Malang merupakan salah satu destinasi wisata terpopuler di Jawa Timur yang menawarkan keindahan alam luar biasa. Dengan ketinggian sekitar 700-1.700 meter di atas permukaan laut, kota ini menjadi lokasi ideal untuk kegiatan outbound.</p>
        
        <h2>Kenapa Batu Malang Cocok untuk Outbound?</h2>
        <p>Batu Malang memiliki udara sejuk dengan suhu rata-rata 15-25°C yang membuat aktivitas outdoor terasa nyaman. Dikelilingi pegunungan yang indah seperti Gunung Arjuno, Gunung Welirang, dan Gunung Panderman, kota wisata ini menawarkan berbagai lokasi outbound dengan pemandangan spektakuler.</p>
        
        <h2>Destinasi Outbound Populer di Batu</h2>
        
        <h3>1. Coban Rondo</h3>
        <p>Air terjun setinggi 84 meter ini menjadi salah satu lokasi favorit untuk kegiatan outbound. Area sekitar air terjun menyediakan ruang luas untuk berbagai aktivitas team building dengan soundtrack alami suara air terjun yang menenangkan.</p>
        
        <h3>2. Selecta</h3>
        <p>Taman rekreasi legendaris ini menawarkan area hijau yang luas, cocok untuk outbound skala besar. Fasilitas yang lengkap dan pemandangan gunung yang memukau menjadikan Selecta pilihan tepat untuk corporate gathering.</p>
        
        <h3>3. Songgoriti</h3>
        <p>Kawasan wisata ini terkenal dengan sumber air panasnya. Kombinasi kegiatan outbound dengan relaksasi di pemandian air panas menjadi paket yang sangat diminati oleh banyak perusahaan.</p>
        
        <h3>4. Batu Rafting</h3>
        <p>Sungai di sekitar Batu menawarkan jalur rafting dengan berbagai tingkat kesulitan. Aktivitas arung jeram ini sangat efektif untuk membangun keberanian dan kerja sama tim.</p>
        
        <blockquote>"Batu Malang bukan sekadar kota wisata, tapi juga laboratorium alam terbaik untuk pengembangan SDM melalui kegiatan outbound." — Tim Explore Outbound</blockquote>
        
        <h2>Fasilitas Pendukung</h2>
        <p>Batu Malang memiliki infrastruktur pariwisata yang sangat baik. Tersedia berbagai pilihan penginapan dari hotel berbintang hingga villa private, restoran dengan berbagai cuisine, serta akses transportasi yang mudah dari Surabaya (sekitar 2-3 jam perjalanan) maupun dari Bandara Abdul Rachman Saleh di Malang.</p>
        
        <h2>Waktu Terbaik untuk Outbound</h2>
        <p>Meskipun Batu bisa dikunjungi sepanjang tahun, musim kemarau (April-Oktober) adalah waktu terbaik untuk kegiatan outbound. Cuaca yang cerah dan minim hujan memastikan semua aktivitas outdoor dapat berjalan lancar tanpa gangguan.</p>
        
        <h3>Kesimpulan</h3>
        <p>Batu Malang menawarkan kombinasi sempurna antara keindahan alam, fasilitas lengkap, dan aksesibilitas yang menjadikannya destinasi outbound terbaik di Jawa Timur. Hubungi Explore Outbound untuk merencanakan kegiatan outbound impian Anda di Batu Malang!</p>
      `
    },
    3: {
      category: 'Team Building',
      date: '10 Feb 2026',
      author: 'Admin Explore',
      readTime: '7 min read',
      title: 'Manfaat Outbound untuk Meningkatkan Produktivitas Karyawan',
      img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
      content: `
        <p>Di era modern ini, banyak perusahaan yang menyadari pentingnya kegiatan outbound sebagai investasi strategis untuk meningkatkan produktivitas karyawan. Mari kita bahas bagaimana outbound dapat memberikan dampak positif yang signifikan bagi organisasi Anda.</p>
        
        <h2>Apa Hubungan Outbound dengan Produktivitas?</h2>
        <p>Outbound bukan sekadar kegiatan rekreasi outdoor. Program outbound yang dirancang dengan baik dapat menjadi katalis perubahan perilaku dan mindset karyawan, yang pada akhirnya berdampak pada peningkatan produktivitas kerja.</p>
        
        <h2>5 Manfaat Utama Outbound bagi Produktivitas</h2>
        
        <h3>1. Membangun Kerja Sama Tim</h3>
        <p>Melalui games dan tantangan yang membutuhkan kolaborasi, karyawan belajar untuk saling mendukung, berkomunikasi efektif, dan bekerja sama mencapai tujuan bersama. Skill ini langsung dapat diterapkan di lingkungan kerja sehari-hari.</p>
        
        <h3>2. Mengembangkan Leadership</h3>
        <p>Kegiatan outbound memberikan kesempatan bagi setiap peserta untuk menunjukkan potensi kepemimpinannya. Dalam situasi yang menantang, sering kali muncul pemimpin-pemimpin alami yang sebelumnya tidak terlihat di kantor.</p>
        
        <h3>3. Mengurangi Stres dan Burnout</h3>
        <p>Routine yang monoton dapat menyebabkan stres dan burnout. Outbound menjadi jeda yang menyegarkan, membantu karyawan me-recharge energi dan kembali bekerja dengan semangat baru.</p>
        
        <h3>4. Meningkatkan Kreativitas</h3>
        <p>Problem-solving games dalam outbound melatih otak untuk berpikir kreatif dan out of the box. Kemampuan ini sangat berharga dalam menghadapi tantangan bisnis yang semakin kompleks.</p>
        
        <h3>5. Memperkuat Budaya Perusahaan</h3>
        <p>Pengalaman bersama selama outbound menciptakan ikatan emosional antar karyawan. Hal ini memperkuat sense of belonging dan budaya perusahaan yang positif.</p>
        
        <blockquote>"Investasi dalam pengembangan SDM melalui outbound bukan biaya, melainkan investasi jangka panjang yang return-nya berlipat ganda." — Tim Explore Outbound</blockquote>
        
        <h2>Studi Kasus: Dampak Outbound pada Perusahaan</h2>
        <p>Berdasarkan pengalaman kami melayani ratusan perusahaan, rata-rata terjadi peningkatan produktivitas 15-25% dalam 3 bulan setelah kegiatan outbound. Tingkat turnover karyawan juga menurun karena meningkatnya kepuasan dan engagement.</p>
        
        <h2>Program Outbound yang Tepat</h2>
        <p>Untuk mendapatkan manfaat maksimal, program outbound harus dirancang secara profesional dengan mempertimbangkan:</p>
        <ul>
          <li>Tujuan spesifik yang ingin dicapai perusahaan</li>
          <li>Profil dan kebutuhan peserta</li>
          <li>Durasi dan intensitas kegiatan</li>
          <li>Follow-up dan evaluasi pasca kegiatan</li>
        </ul>
        
        <h3>Kesimpulan</h3>
        <p>Outbound adalah salah satu cara paling efektif untuk meningkatkan produktivitas karyawan secara holistik. Dengan program yang dirancang secara profesional, outbound dapat mentransformasi dinamika tim dan mendorong kinerja organisasi ke level berikutnya. Konsultasikan kebutuhan outbound perusahaan Anda dengan Explore Outbound untuk mendapatkan program yang customized dan berdampak!</p>
      `
    },
    4: {
      category: 'Aktivitas',
      date: '8 Feb 2026',
      author: 'Admin Explore',
      readTime: '5 min read',
      title: 'Serunya Rafting di Sungai Batu: Petualangan yang Tak Terlupakan',
      img: 'https://images.unsplash.com/photo-1530866495561-507c83024df1?w=800&q=80',
      content: `
        <p>Salah satu aktivitas paling seru dan menantang yang bisa Anda coba di Batu Malang adalah rafting atau arung jeram. Dengan aliran sungai yang bervariasi dari level mudah hingga menantang, pengalaman rafting di Batu akan menjadi kenangan yang tak terlupakan.</p>
        
        <h2>Mengapa Rafting di Batu Begitu Spesial?</h2>
        <p>Sungai-sungai di kawasan Batu Malang mengalir melewati landscape yang dramatis — tebing-tebing hijau, hutan tropis yang rimbun, dan formasi bebatuan alami. Suhu air yang sejuk dan udara pegunungan yang segar menambah keseruan petualangan ini.</p>
        
        <h2>Persiapan Sebelum Rafting</h2>
        <ul>
          <li>Gunakan pakaian yang nyaman dan cepat kering</li>
          <li>Bawa baju ganti dan handuk</li>
          <li>Gunakan sandal atau sepatu yang tidak licin</li>
          <li>Simpan barang berharga di tempat yang aman</li>
          <li>Ikuti briefing keselamatan dengan seksama</li>
        </ul>
        
        <h2>Tingkat Kesulitan</h2>
        <p>Kami menyediakan jalur rafting dengan berbagai tingkat kesulitan, mulai dari Grade II yang cocok untuk pemula dan keluarga, hingga Grade III-IV untuk para adrenaline junkie yang mencari tantangan lebih.</p>
        
        <blockquote>"Rafting bukan hanya tentang mengarungi jeram, tapi tentang membangun keberanian, kepercayaan, dan kerja sama tim yang solid." — Instruktur Explore Outbound</blockquote>
        
        <h2>Rafting sebagai Team Building</h2>
        <p>Rafting sangat efektif sebagai sarana team building karena membutuhkan koordinasi, komunikasi, dan saling percaya antar anggota tim. Setiap peserta harus mendayung secara sinkron dan mengikuti arahan captain untuk menavigasi jeram dengan aman.</p>
        
        <h3>Kesimpulan</h3>
        <p>Jika Anda mencari aktivitas outbound yang memadukan petualangan, keseruan, dan team building, rafting di Batu Malang adalah jawabannya. Hubungi kami untuk booking dan informasi lebih lanjut!</p>
      `
    },
    5: {
      category: 'Guide',
      date: '5 Feb 2026',
      author: 'Admin Explore',
      readTime: '6 min read',
      title: 'Panduan Lengkap Outbound untuk Perusahaan: Dari Persiapan hingga Evaluasi',
      img: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&q=80',
      content: `
        <p>Menyelenggarakan outbound perusahaan yang sukses membutuhkan perencanaan matang. Panduan ini akan membantu Anda mempersiapkan, melaksanakan, dan mengevaluasi kegiatan outbound secara komprehensif.</p>
        
        <h2>Tahap Persiapan</h2>
        <h3>1. Analisis Kebutuhan</h3>
        <p>Identifikasi masalah atau kebutuhan spesifik yang ingin diatasi melalui outbound. Apakah ada isu komunikasi, leadership gap, atau perlunya penyegaran team spirit? Analisis ini akan menentukan desain program yang tepat.</p>
        
        <h3>2. Pembentukan Panitia</h3>
        <p>Bentuk tim kecil yang bertanggung jawab untuk mengkoordinasikan segala persiapan, mulai dari budget, logistik, hingga komunikasi dengan peserta.</p>
        
        <h3>3. Pemilihan Vendor</h3>
        <p>Pilih vendor outbound yang profesional dan berpengalaman. Pastikan mereka memiliki track record yang baik, fasilitator berkualitas, dan standar keselamatan yang tinggi.</p>
        
        <h2>Tahap Pelaksanaan</h2>
        <p>Pada hari H, pastikan semua peserta hadir tepat waktu dan dalam kondisi prima. Briefing awal sangat penting untuk menyamakan ekspektasi dan memastikan keselamatan semua peserta.</p>
        
        <blockquote>"Outbound yang berhasil adalah outbound yang membuat setiap peserta merasa terlibat, tertantang, dan akhirnya mendapatkan insight baru." — Tim Explore Outbound</blockquote>
        
        <h2>Tahap Evaluasi</h2>
        <p>Setelah kegiatan selesai, lakukan evaluasi yang meliputi:</p>
        <ol>
          <li>Feedback dari peserta melalui survei atau FGD</li>
          <li>Review pencapaian terhadap objectives awal</li>
          <li>Identifikasi area improvement untuk kegiatan selanjutnya</li>
          <li>Dokumentasi lessons learned</li>
        </ol>
        
        <h3>Kesimpulan</h3>
        <p>Dengan mengikuti panduan ini, Anda dapat memastikan kegiatan outbound perusahaan berjalan profesional dan memberikan dampak nyata. Explore Outbound siap menjadi partner Anda dalam merancang program outbound terbaik!</p>
      `
    },
    6: {
      category: 'Fun Games',
      date: '1 Feb 2026',
      author: 'Admin Explore',
      readTime: '5 min read',
      title: 'Rekomendasi Games Outbound Seru untuk Semua Usia',
      img: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&q=80',
      content: `
        <p>Games outbound yang tepat dapat membuat kegiatan Anda menjadi berkesan dan penuh tawa. Berikut adalah rekomendasi games yang cocok untuk berbagai kelompok usia dan bisa dimainkan di area outdoor Batu Malang.</p>
        
        <h2>Games untuk Ice Breaking</h2>
        <h3>1. Human Knot</h3>
        <p>Peserta berdiri melingkar dan saling bergandengan secara acak. Tantangan: melepaskan simpul tanpa melepas tangan. Game ini melatih komunikasi dan problem solving.</p>
        
        <h3>2. Two Truths and a Lie</h3>
        <p>Setiap peserta menyebutkan dua fakta benar dan satu kebohongan tentang dirinya. Peserta lain harus menebak mana yang bohong. Sangat efektif untuk saling mengenal.</p>
        
        <h2>Games untuk Team Building</h2>
        <h3>3. Blind Maze</h3>
        <p>Satu orang ditutup matanya dan harus menavigasi labirin hanya berbekal arahan verbal dari tim. Game ini mengasah kepercayaan dan komunikasi yang presisi.</p>
        
        <h3>4. Tower Building</h3>
        <p>Setiap tim mendapat bahan yang sama (bambu, tali, karton) untuk membangun menara setinggi mungkin dalam waktu terbatas. Melatih kreativitas, strategi, dan kerja sama.</p>
        
        <h3>5. Pipeline</h3>
        <p>Tim harus mengalirkan bola dari satu titik ke titik lain menggunakan potongan pipa/bambu. Setiap anggota memegang satu potongan. Jika bola jatuh, harus mengulang dari awal.</p>
        
        <blockquote>"Games outbound bukan sekadar permainan. Setiap game dirancang dengan tujuan pembelajaran spesifik yang relevan dengan dunia kerja." — Tim Explore Outbound</blockquote>
        
        <h2>Games untuk Fun & Energizer</h2>
        <h3>6. Amazing Race</h3>
        <p>Tim-tim berlomba menyelesaikan serangkaian tantangan di berbagai pos. Menguji kecepatan, ketepatan, dan strategi tim.</p>
        
        <h3>7. Water Challenge</h3>
        <p>Berbagai permainan seru yang melibatkan air. Sangat menyegarkan di cuaca panas dan selalu membuat peserta tertawa lepas.</p>
        
        <h3>Kesimpulan</h3>
        <p>Pemilihan games yang tepat sangat menentukan keberhasilan kegiatan outbound. Tim Explore Outbound memiliki koleksi ratusan games yang bisa disesuaikan dengan kebutuhan dan tema kegiatan Anda. Konsultasikan sekarang!</p>
      `
    }
  };

  // Open blog detail
  document.querySelectorAll('[data-blog-id]').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      const id = this.getAttribute('data-blog-id');
      openBlogModal(id);
    });
  });

  function openBlogModal(id) {
    const data = blogData[id];
    if (!data || !blogModal) return;

    const contentHTML = `
      <span class="blog-card-category" style="position:static;display:inline-block;margin-bottom:15px;">${data.category}</span>
      <h1 style="font-size:1.8rem;margin-bottom:15px;line-height:1.3;">${data.title}</h1>
      <div class="blog-detail-meta" style="margin-bottom:25px;">
        <span><i class="fas fa-calendar-alt"></i> ${data.date}</span>
        <span><i class="fas fa-user"></i> ${data.author}</span>
        <span><i class="fas fa-clock"></i> ${data.readTime}</span>
      </div>
      <img src="${data.img}" alt="${data.title}" class="blog-detail-img" style="width:100%;border-radius:12px;margin-bottom:30px;max-height:400px;object-fit:cover;">
      <div class="blog-detail-content">
        ${data.content}
      </div>
      <div class="blog-share" style="margin-top:30px;padding-top:20px;border-top:1px solid #eee;">
        <span>Bagikan:</span>
        <a href="https://wa.me/?text=${encodeURIComponent(data.title + ' - Explore Outbound Batu Malang')}" target="_blank" class="share-wa" title="Share via WhatsApp"><i class="fab fa-whatsapp"></i></a>
        <a href="https://www.facebook.com/sharer/sharer.php?quote=${encodeURIComponent(data.title)}" target="_blank" class="share-fb" title="Share via Facebook"><i class="fab fa-facebook-f"></i></a>
        <a href="https://twitter.com/intent/tweet?text=${encodeURIComponent(data.title)}" target="_blank" class="share-tw" title="Share via Twitter"><i class="fab fa-twitter"></i></a>
      </div>
    `;

    blogModal.querySelector('.blog-modal-content').innerHTML = contentHTML;
    blogOverlay.classList.add('show');
    blogModal.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  // Close blog modal
  const blogModalCloseBtn = document.querySelector('.blog-modal-close button');
  if (blogModalCloseBtn) {
    blogModalCloseBtn.addEventListener('click', closeBlogModal);
  }
  if (blogOverlay) {
    blogOverlay.addEventListener('click', closeBlogModal);
  }

  function closeBlogModal() {
    if (blogOverlay) blogOverlay.classList.remove('show');
    if (blogModal) blogModal.classList.remove('show');
    document.body.style.overflow = '';
  }

  // Close modals on ESC key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeLightbox();
      closeBlogModal();
    }
  });

  // ============ SMOOTH SCROLL FOR ANCHORS ============
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    });
  });

  // ============ WHATSAPP LINK ============
  window.openWhatsApp = function (message) {
    const phone = '6281234567890'; // Replace with actual phone
    const defaultMsg = message || 'Halo, saya tertarik dengan paket outbound di Batu Malang. Bisa info lebih lanjut?';
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(defaultMsg)}`;
    window.open(url, '_blank');
  };

});
