/* ==========================================================================
   CONFIG.JS — SEMUA KONTEN WEBSITE ADA DI SINI
   --------------------------------------------------------------------------
   Kamu cukup mengedit file ini. TIDAK PERLU menyentuh index.html / script.js.

   DAFTAR ISI (cari dengan Ctrl+F pada judul bagian):
     1. IDENTITAS            nama, role, email, CV
     2. HERO                 teks berganti, video latar, animasi bunga
     3. EXPERIENCE           riwayat kerja, ACADEMIC (pendidikan), organisasi
     4. STATS                angka ringkas
     5. REAL PROJECT         proyek kerja nyata (tab "Real Project")
     6. CASE STUDY           analisis mandiri: SQL, Power BI, Excel, App Script
                             (tab "Case Study")
     7. CERTIFICATES         sertifikat kursus online
     8. SKILLS (tools + kompetensi) / WORKFLOW / FOOTER

   ATURAN EMAS
   - Teks selalu di dalam tanda kutip "seperti ini".
   - Setiap baris/item dipisah KOMA di akhir, kecuali item paling terakhir.
   - Field OPSIONAL yang dikosongkan ("" atau []) TIDAK akan ditampilkan
     di website. Jadi tidak ada tombol mati atau tulisan "belum tersedia".

   TENTANG LINK
   - Link Google Drive harus diset "Anyone with the link".
   - Link file (PDF, lampiran, dokumen): pakai link share biasa
       https://drive.google.com/file/d/FILE_ID/view?usp=sharing
   - Link GAMBAR dari Drive: pakai format
       https://lh3.googleusercontent.com/d/FILE_ID
     Kalau masih tidak muncul, cara paling stabil adalah menaruh gambar
     di folder "images/" di repo GitHub, lalu tulis: image: "images/nama.png"
   - File di repo GitHub (video, PDF, xlsx) cukup ditulis path-nya,
     contoh: "video/sql-demo.mp4". Batas GitHub 100 MB per file.
   ========================================================================== */

const SITE_CONFIG = {

  /* ======================================================================
     1. IDENTITAS
     ====================================================================== */
  name: "Reudinta Zesha",
  location: "Tangerang",
  locationFlag: "🇮🇩",
  role: "📊 Supply Chain & Analyst",
  email: "reudintazha@gmail.com",
  linkedin: "https://linkedin.com/in/reudinta-zesha/",

  // Form kontak di bagian bawah: pesan terkirim langsung ke email.
  //   enabled : false = form disembunyikan
  //   to      : kosongkan = pakai "email" di atas
  //   subject : judul email yang kamu terima
  // CATATAN: layanan gratis FormSubmit. Saat pesan PERTAMA masuk, kamu
  // dapat email konfirmasi dari FormSubmit — klik "Activate Form" sekali,
  // setelah itu semua pesan masuk otomatis ke inbox (cek juga folder Spam).
  contactForm: {
    enabled: true,
    to: "",
    subject: "Pesan baru dari portofolio"
  },

  // Link CV untuk tombol "Download CV". Kosong = tombol disembunyikan.
  cvUrl: "",

  // true = tampil status "Available for work"
  available: true,


  /* ======================================================================
     2. HERO (halaman paling atas)
     ====================================================================== */
  heroWords: ["operational data", "messy spreadsheets", "raw logistics data"],
  heroSubtext: "I specialize in creating thoughtful and impactful systems, optimizing supply chain workflows, and translating raw data into robust business execution.",

  heroVideo: {
    enabled: true,
    src: "video/intro.mp4",   // file harus benar-benar ada di repo
    overlayOpacity: 0.5,      // 0 = terang, 1 = gelap
    volume: 0.6,              // 0 = diam, 1 = paling keras
    // Video selalu mulai mute (aturan browser). Pengunjung menyalakan
    // suara lewat tombol di pojok kanan bawah hero.
  },

  flowerAnimation: {
    enabled: true,
    emojis: ["🌸", "🌼", "🌺"],
    count: 10,
  },


  /* ======================================================================
     3. EXPERIENCE (pengalaman kerja)
     ----------------------------------------------------------------------
     description : satu kalimat = satu elemen array (tampil sebagai bullet).

     Supaya bagian ini tidak polos, tiap pengalaman boleh punya:
       logo   : gambar logo perusahaan (kotak kecil di samping judul).
                Kosong = otomatis dibuat badge inisial perusahaan.
       photos : foto kegiatan / kantor / gudang / bukti kerja (boleh banyak).
                Format: [{ url: "...", caption: "keterangan singkat" }]
                caption boleh dihapus. Klik foto = diperbesar.
                Kosong ([]) = tidak ada galeri foto.

     Link foto/logo boleh link Drive biasa (.../file/d/ID/view) — otomatis
     diubah jadi gambar. Paling stabil: taruh di folder "images/" di repo,
     contoh: "images/spx-gudang.jpg".
     ====================================================================== */
  experience: [
    {
      role: "Inventory Analyst",
      company: "PT Nusantara Express Kilat (SPX Express)",
      period: "April 2026 — July 2026",
      logo: "",
      photos: [
        // { url: "images/spx-1.jpg", caption: "Monitoring pergerakan aset" },
        // { url: "images/spx-2.jpg", caption: "Dashboard tracking di tim" },
      ],
      description: [
        "Managed IT asset movements across 3,000+ operational sites, coordinating with logistics vendors and warehouse head to monitor operational performance, resolve shipment discrepancies, and support efficient asset availability.",
        "Verified 50+ daily asset movements, ensuring quantities, asset types, and physical conditions matched submitted requests.",
        "Conducted root cause analysis on asset delivery discrepancies and coordinated issue resolution with vendors, warehouse teams, and internal stakeholders.",
        "Tracked end-to-end request fulfillment across 3,000+ sites, from request submission and repair coordination to final asset delivery, while maintaining operational monitoring and reporting."
      ].join("\n")
    },
    {
      role: "Intern Support Distribution Development",
      company: "PT Garudafood Putra Putri Jaya Tbk",
      period: "July 2025 — January 2026",
      logo: "",
      photos: [
        // { url: "images/garudafood-1.jpg", caption: "Presentasi KPI dashboard" },
      ],
      description: [
        "Maintained and enhanced KPI dashboards for divisional management and 4 regional heads, enabling consistent monitoring of Sales Achievement, Distribution Coverage, Billing Rate, and Target Realization.",
        " Calculated incentives for 2,000+ sales employees across 5 schemes, achieving 100% payout accuracy.",
        "Reconciled sales data and delivered weekly and monthly reports to support performance reviews.",
        " Analyzed regional coverage using QGIS to assess territory productivity and support distribution expansion planning."
      ].join("\n")
    }
  ],


  /* ======================================================================
     3a. ACADEMICS (pendidikan & pertukaran pelajar)
     ----------------------------------------------------------------------
     Tampil di bawah Experience, di atas Organization, sebagai bagian
     "Education & exchange". Formatnya sama dengan Experience.
     Array kosong = bagian ini tidak tampil.

       role        : gelar / program (boleh ditulis "degree" juga)
       company     : kampus (boleh ditulis "institution" juga)
       period      : masa studi
       logo        : logo kampus (opsional)
       photos      : foto yang mewakili (opsional), [{ url, caption }]
       description : satu kalimat = satu bullet

     Real Project akademik otomatis tersambung ke sini lewat field "madeAt"
     (lihat bagian 5), jadi muncul sebagai chip "Project dari sini".
     ====================================================================== */
  academics: [
    {
      role: "Bachelor of Industrial Engineering",
      company: "Al Azhar University Indonesia",
      period: "2021 — 2025",
      logo: "",
      photos: [
        // { url: "images/kampus-1.jpg", caption: "Presentasi SEMNASTEK 2025" },
      ],
      description: [
        "GPA: 3.55/4.00 | Relevant coursework: Operations Research, Industrial Statistics, Supply Chain Management, Lean Manufacturing.",
        "Presented research at SEMNASTEK 2025; applied Green Value Stream Mapping and reported approximately 44% higher waste-recycling rate.",
        "Roles: Practicum Assistant – Technical Drawing & Information System Design Analysis."
      ].join("\n")
    },
    {
      role: "Exchange Program",
      company: "Telkom University, Bandung",
      period: "Sep 2024 — Jan 2025",
      logo: "",
      photos: [
        // { url: "images/telkom-1.jpg", caption: "Tim proyek aplikasi web" },
      ],
      description: [
        "Led a 4-member team building a Laravel and MySQL web application with CRUD features and user authentication."
      ].join("\n")
    }
  ],


  /* ======================================================================
     3b. ORGANIZATIONS (pengalaman organisasi)
     ----------------------------------------------------------------------
     Tampil di bawah Experience sebagai bagian "Leadership & organizations".
     Formatnya sama dengan Experience. Array kosong = bagian ini tidak tampil.

       role        : jabatan
       company     : nama organisasi (boleh ditulis "organization" juga)
       period      : masa jabatan
       logo        : logo organisasi (opsional)
       photos      : foto yang mewakili (opsional), [{ url, caption }]
       description : jobdes, satu kalimat = satu bullet

     Foto: taruh di folder "images/" (paling stabil) lalu tulis path-nya.
     ====================================================================== */
  organizations: [
    {
      role: "Chairman",
      company: "Industrial Engineering Student Organization, Al Azhar University",
      period: "May 2023 — Mar 2024",
      logo: "",
      photos: [
         { url: "https://drive.google.com/file/d/1XIFsoX1sg306kl8F32c7veNOXDkQfdp7/view?usp=sharing", caption: "Pembuatan Tempat sampah  Desbin" },
        { url: "https://drive.google.com/file/d/1bvEf1QuX3xvqskb5ssJ0pqO7rqhPV3xa/view?usp=drive_link", caption: "Foto Bersama Desbin Desa Sukanegara" }
              ],
      description: [
        "Led 21 members across 5 divisions and monitored KPIs for 10+ annual student-organization programs.",
        "Analyzed member feedback using Customer Satisfaction Index and Importance-Performance Analysis to identify improvement actions.",
        "Managed budgets, allocated resources, and presented program updates to faculty and university leaders."
      ].join("\n")
    }
  ],


  /* ======================================================================
     4. STATS
     ====================================================================== */
  stats: [
    { label: "Bachelor of Industrial Engineering", value: "GPA 3.55/4.00", suffix: "" },
    { label: "Automation Scripts",                 value: 4,              suffix: "+" },
    { label: "Hours Saved / Month",                value: 40,             suffix: "h" },
  ],

  spreadsheetId: "MASUKKAN_SPREADSHEET_ID_ANDA_DISINI",


  /* ======================================================================
     5. REAL PROJECT (tab "Real Project")
     ----------------------------------------------------------------------
     Template satu project (salin lalu isi):

       {
         title: "",
         category: "",
         description: "",
         tools: "Tool 1, Tool 2",        // dipisah koma -> jadi chip
         image: "",                      // lihat aturan link gambar di atas
         demoUrl: "",                    // kosong = tombol demo tidak tampil
         metrics: "Angka 1 | Angka 2",   // dipisah tanda |
         madeAt: "SPX Express",          // project ini dibuat di mana (opsional, lihat di bawah)
         madeAtPeriod: "",               // opsional; kosong = ikut periode di Experience/Academic
         actionsTaken:   ["bullet 1", "bullet 2"],   // "Action Taken"
         businessImpact: ["bullet 1", "bullet 2"],   // "Business Impact"
         attachments: [                  // lampiran PDF/dokumen (opsional)
           { name: "Nama tampil", type: "pdf", url: "https://..." }
         ]
       },

     type lampiran: pdf, doc, sheet, image, ppt, zip.
     Lampiran dengan url "" otomatis tidak ditampilkan.

     MENYAMBUNGKAN PROJECT KE EXPERIENCE / ACADEMIC
       madeAt = nama tempat project dibuat. Cukup sebagian nama, tidak perlu
       persis, tapi harus ada di "company" pada Experience / Academic / Organization.
       Contoh: madeAt: "SPX Express"   atau   madeAt: "Al Azhar University".
       Hasilnya:
         - kartu & detail project memuat lencana "Dibuat di SPX Express · April 2026 — July 2026"
           (diklik = meluncur ke pengalaman itu di bagian Experience);
         - di bagian Experience / Academic muncul chip "Project dari sini"
           yang kalau diklik membuka detail project.
       Dikosongkan = tidak ada lencana dan tidak ada chip.
     ====================================================================== */
  fallbackProjects: [

    // ---------- Project 1 ----------
    {
      title: "IT Asset Tracking Dashboard",
      madeAt: "SPX Express",
      category: "Automation",
      description: "A centralized digital ecosystem built to track IT assets in motion, enabling real-time status updates and ensuring zero shipment anomalies fall through the cracks.",
      tools: "Google Apps Script, Google Sheets, JavaScript",
      image: "https://lh3.googleusercontent.com/d/1QqNjHmNDAMNPQHofgZgg0cHCfedguYTN",
      demoUrl: "https://script.google.com/macros/s/AKfycbyVKn6KCRlxw5StXsXAaaR3ogn_Czy6wFAtThEsfxdkKpnGmbCvwevszVdt1Nar1E774w/exec",
      metrics: "500+ Assets Tracked | 58% Pending Status Reduction | Enhanced Real-Time Visibility",
      actionsTaken: [
        "Built a centralized digital ecosystem to track IT assets in motion across 3,000+ operational sites",
        "Designed real-time status update workflows to catch shipment discrepancies before they became bottlenecks",
        "Integrated Google Apps Script with Google Sheets for live data synchronization and automated alerts"
      ],
      businessImpact: [
        "Tracked 500+ IT assets with full end-to-end visibility",
        "Enabled faster identification and follow-up of requests pending for over 30 days.",
        "Improved monitoring of outstanding requests, helping teams prioritize and resolve long-pending asset issues."
      ],
      attachments: [
        { name: "Flowchart Proses Tracking",  type: "pdf", url: "" },
        { name: "Handbook / SOP Penggunaan",  type: "pdf", url: "" }
      ]
    },

    // ---------- Project 2 ----------
    {
      title: "IT Asset Request & Return Form",
      madeAt: "SPX Express",
      category: "Web App",
      description: "Developed a web-based request management system using Google Apps Script and Google Workspace to streamline IT asset repair and return submissions across facilities. The system replaces manual request forms with a standardized, validated, and trackable workflow.",
      tools: "Google Apps Script, HTML, CSS",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      demoUrl: "https://script.google.com/macros/s/AKfycbyLGi-9oJsdmxEM2vxPTaYiK_fH4hs1DYdDTVKCxNXnaGtjGMdhXrN4HyhBY3zRMMdADg/exec",
      metrics: "60% Fewer Duplicate Entries | 25% Higher Processing Capacity | 50% Time Saved",
      actionsTaken: [
        "Built a web-based request management system with Google Apps Script and Google Workspace",
        "Replaced manual paper-based request forms with a standardized, validated digital workflow",
        "Added input validation rules to catch duplicate and incomplete submissions before they entered the queue"
      ],
      businessImpact: [
        "Cut duplicate entries by 60%",
        "Increased processing capacity by 25%",
        "Saved the team 50% of the time previously spent on manual processing"
      ],
      attachments: [
        { name: "UML Sistem Web Request", type: "image", url: "https://drive.google.com/file/d/1WJ0fcVOwK0X1GxlDOahV2ZH_JUu3MJdh/view?usp=sharing" },
         { name : "FRD Service Dammy Data",type: "PDF", url : "https://drive.google.com/file/d/1_QXUeKDDWcxLUwT0-6-lbTr_f5QV-eEa/view?usp=sharing"}
      ]
    },

    // ---------- Project 3 ----------
    {
      title: "Summary Tracker",
      madeAt: "SPX Express",
      category: "Automation Report",
      description: "An automated cross-functional monitoring tool generated to report overall asset performance instantly—without anyone needing to touch a spreadsheet manually.",
      tools: "Google Apps Script, HTML, CSS",
      image: "https://lh3.googleusercontent.com/d/1x0egIBulg4WIMMO3SivxGkWz44DXnhga",
      demoUrl: "https://script.google.com/macros/s/AKfycbyVKn6KCRlxw5StXsXAaaR3ogn_Czy6wFAtThEsfxdkKpnGmbCvwevszVdt1Nar1E774w/exec?page=summary",
      metrics: "Auto-Updated Reports | Automated Email Reminders",
      actionsTaken: [
        "Built an automated cross-functional monitoring tool to report overall asset performance instantly",
        "Set up scheduled triggers to auto-refresh the summary without manual spreadsheet edits",
        "Configured automated email reminders to keep stakeholders updated without manual follow-up"
      ],
      businessImpact: [
        "Delivered auto-updated reports with zero manual spreadsheet work",
        "Improved stakeholder response time through automated reminders"
      ],
      attachments: []
    },

    // ---------- Project 4 ----------
    {
      title: "Summary Performance Salesman",
      madeAt: "Garudafood",
      category: "Spreadsheet Report",
      description: "An advanced sales monitoring matrix designed to automate complex incentive calculation frameworks and operational business rules, providing clear regional performance evaluation visibility.",
      tools: "Spreadsheet",
      image: "https://plus.unsplash.com/premium_photo-1671461774955-7aab3ab41b90?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      demoUrl: "https://docs.google.com/spreadsheets/d/173XxPf8qLSWQoUYgc6112VTYTBNqE_BTAJ1FeA5GXQg/edit?gid=0#gid=0",
      metrics: "2,000+ Sales Staff Covered | 100% Payout Accuracy | Automated Analytics",
      actionsTaken: [
        "Designed an advanced sales monitoring matrix to automate complex incentive calculation frameworks",
        "Encoded operational business rules into Advanced Excel, Pivot Tables, and OLAP models",
        "Built regional performance evaluation views for divisional management and regional heads"
      ],
      businessImpact: [
        "Covered 2,000+ sales staff across 5 incentive schemes",
        "Achieved 100% payout accuracy",
        "Enabled automated analytics for faster regional performance decisions"
      ],
      attachments: [
        { name: "Skema Perhitungan Insentif", type: "sheet", url: "" }
      ]
    },

    // ---------- Project 5 ----------
    {
      title: "Digital Promotion System for Culinary SME (Dapur Siteteh)",
      madeAt: "Al Azhar University",
      category: "Academic Project",
      description: "Applied Machine Learning algorithms to identify high-value customer segments and generate data-driven promotional strategies using historical SME transaction data, enabling optimized bundling and customer acquisition.",
      tools: "Python, K-Means Clustering, Market Basket Analysis (Apriori, FP-Growth), Excel",
      image: "https://plus.unsplash.com/premium_photo-1671461774955-7aab3ab41b90?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      demoUrl: "",
      metrics: "300+ Transactions Analyzed | Data-Driven Bundling | Cluster Insights",
      actionsTaken: [
        "Applied K-Means Clustering to segment high-value customers from historical transaction data",
        "Ran Market Basket Analysis (Apriori, FP-Growth) to uncover product bundling opportunities",
        "Translated model outputs into concrete, data-driven promotional strategies"
      ],
      businessImpact: [
        "Analyzed 300+ transactions to inform promotional strategy",
        "Delivered data-driven bundling recommendations for the SME",
        "Produced actionable cluster insights to support customer acquisition"
      ],
      attachments: [
        { name: "Laporan Lengkap (PDF)", type: "pdf", url: "" }
      ]
    },

    // ---------- Project 6 ----------
    {
      title: "Tofu Wastewater Optimization via Green VSM",
      madeAt: "Al Azhar University",
      category: "Academic Project",
      description: "Applied Green Value Stream Mapping (Green VSM) and Mass Balance Analysis to support the integration of Nata de Soya production processes. Evaluated strategic alternatives using the TOWS Matrix and Supply Chain Mapping to identify operational improvements and sustainability opportunities.",
      tools: "Green Value Stream Mapping (GVSM), Mass Balance Analysis, Supply Chain Mapping, TOWS Analysis",
      image: "https://plus.unsplash.com/premium_photo-1671461774955-7aab3ab41b90?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      demoUrl: "",
      metrics: "~44% Waste Recycling Rate | Best Presenter at SEMNASTEK 2025",
      actionsTaken: [
        "Applied Green Value Stream Mapping and Mass Balance Analysis to integrate Nata de Soya production",
        "Evaluated strategic alternatives using the TOWS Matrix and Supply Chain Mapping",
        "Identified operational improvement and sustainability opportunities across the process"
      ],
      businessImpact: [
        "Achieved a ~44% waste recycling rate",
        "Recognized as Best Presenter at SEMNASTEK 2025"
      ],
      attachments: [
        { name: "Green VSM Flowchart",  type: "pdf", url: "" },
        { name: "Paper SEMNASTEK 2025", type: "pdf", url: "" }
      ]
    }
  ],


  /* ======================================================================
     6. CASE STUDY (tab "Case Study") — analisis mandiri
     ----------------------------------------------------------------------
     Kartu di halaman depan tampil seperti kartu Real Project (gambar,
     kategori, judul, metrik, tools). Klik kartu -> jendela detail berisi
     video, screenshot, presentasi/PDF yang langsung terbuka di halaman,
     dan tombol demo.

     Template satu case study (salin lalu isi). SEMUA field selain title
     bersifat opsional — yang kosong ("" atau []) TIDAK tampil sama sekali.

       {
         title: "",
         category: "",                // label kecil, mis. "SQL", "Power BI"
         group: "",                   // kelompok filter (lihat caseStudyGroups di bawah);
                                      // kosong = pakai nilai category
         icon: "fa-database",         // ikon cadangan kalau "image" kosong
         image: "",                   // gambar sampul (dipakai kalau tidak ada preview live)
         previewUrl: "",              // opsional: link yang tampil LANGSUNG di kartu depan
                                      // (kosong = otomatis dari docs / demo Google Sheets,
                                      //  Slides, Looker Studio pertama)
         description: "",
         tools: "Tool 1, Tool 2",     // dipisah koma
         metrics: "Angka 1 | Angka 2",// dipisah tanda |
         actionsTaken:   ["bullet 1", "bullet 2"],
         businessImpact: ["bullet 1", "bullet 2"],

         videoUrl: "",                // video pengerjaan / walkthrough
         screenshots: [],             // galeri gambar, klik = diperbesar
         docs: [],                    // PPT / PDF -> langsung terbuka di halaman
         demos: []                    // tombol demo, BOLEH LEBIH DARI SATU
       },

     videoUrl yang didukung:
       - YouTube (watch / youtu.be / shorts)  -> paling disarankan, set "Unlisted"
       - Google Drive  .../file/d/FILE_ID/view...   (Anyone with the link)
       - Loom          https://www.loom.com/share/...
       - File langsung "video/sql-demo.mp4"  (maks 100 MB di GitHub)

     screenshots, contoh:
       screenshots: [
         { url: "images/churn-1.png", caption: "Halaman Overview" },
         { url: "images/churn-2.png", caption: "Halaman Detail Kontrak" }
       ],

     docs  (presentasi / PDF yang bisa dibuka langsung oleh pengunjung)
       Boleh LEBIH DARI SATU; pengunjung memilih lewat tombol kecil.
       Link Drive (PDF, PPT/PPTX, XLSX) otomatis ditampilkan lewat viewer.
       docs: [
         { name: "Slide Presentasi", type: "ppt", url: "https://drive.google.com/file/d/ID/view?usp=sharing" },
         { name: "Laporan Lengkap",  type: "pdf", url: "https://drive.google.com/file/d/ID/view?usp=sharing" }
       ],
       type: pdf | ppt | sheet (menentukan ikon saja).

     FILE DI GITHUB (cara paling stabil, tanpa Google Drive)
       Taruh file di repo, lalu tulis path-nya saja (tanpa https://):
         docs: [
           { name: "Slide Presentasi", type: "pdf",   url: "docs/churn-slide.pdf" },
           { name: "Dashboard Excel",  type: "sheet", url: "files/churn-dashboard.xlsx" }
         ],
       - PDF  -> tampil langsung di halaman (paling cepat & paling aman).
       - PPTX / XLSX / DOCX -> tampil lewat Microsoft Office Online Viewer.
         Hanya jalan setelah website ONLINE (GitHub Pages), bukan dari file
         di komputer. Batas ukuran viewer: PPTX maks ~10 MB, XLSX maks ~5 MB.
       - Selalu muncul tombol "Download file" untuk pengunjung.
       - SARAN: ubah PPT jadi PDF (File -> Export -> PDF) lalu pakai PDF-nya.
         Kamu tetap bisa menyediakan file Excel aslinya sebagai tombol di "demos".
       - Nama file: huruf kecil, tanpa spasi (pakai tanda -), dan tulisan di
         config harus SAMA PERSIS (GitHub membedakan huruf besar/kecil).
       Struktur folder repo yang disarankan:
         index.html  script.js  style.css  config.js
         images/  docs/  files/  video/

     demos (tombol yang membuka tab baru — BOLEH BANYAK)
       Cocok untuk file Excel / Google Sheets (pengunjung bisa utak-atik
       langsung), repo GitHub, Looker Studio, Apps Script web app, dsb.
       demos: [
         { name: "Buka Excel Interaktif", url: "https://docs.google.com/spreadsheets/d/ID/edit?usp=sharing" },
         { name: "Versi Looker Studio",   url: "https://lookerstudio.google.com/reporting/ID" },
         { name: "Download .pbix",        url: "https://drive.google.com/file/d/ID/view?usp=sharing" }
       ]
       Tombol pertama tampil menonjol, sisanya gaya sekunder.
       Tips Excel: upload ke Google Drive, buka dengan Google Sheets, lalu
       Share -> "Anyone with the link" (Viewer) supaya orang tidak mengubah
       file aslimu.

     ----------------------------------------------------------------------
     REKOMENDASI UNTUK POWER BI VERSI GRATIS
     Power BI gratis tidak bisa "Publish to web", jadi dashboard tidak bisa
     dibuka interaktif di website. Kombinasi terbaik untuk tetap memamerkannya:
       1. Screenshot tiap halaman report (Win + Shift + S) -> "screenshots",
          pilih yang terbaik jadi "image" (sampul kartu).
       2. Rekam layar 1-3 menit saat kamu klik slicer/filter/drill-down
          (Xbox Game Bar: Win + G, atau OBS) -> upload YouTube Unlisted ->
          "videoUrl". Ini yang paling mirip demo interaktif.
       3. Export PDF: di Power BI Desktop, File -> Export -> Export to PDF
          -> taruh di Drive -> "docs". Pengunjung bisa scroll tiap halaman.
       4. Slide storytelling (PPT/PDF): halaman dashboard + insight +
          rekomendasi bisnis -> "docs". Rekruter suka bagian ini.
       5. File .pbix di Drive -> "demos" ("Download .pbix") untuk yang punya
          Power BI Desktop (gratis).
       6. Versi Looker Studio dari dashboard yang sama: link report-nya
          ditempel di "docs" akan tampil INTERAKTIF langsung di halaman
          (Looker Studio: Share -> Anyone with the link -> Viewer).
     ====================================================================== */
  // Urutan tombol filter di tab Case Study. Nama harus sama persis dengan
  // field "group" di tiap case study. Kelompok yang belum punya isi otomatis
  // tidak ditampilkan; kalau cuma ada satu kelompok, tombol filter hilang.
  // Tombol di atas daftar Case Study yang mengarah ke repo berisi file asli
  // (dataset, .pbix, .xlsx, .pptx). Kosongkan url untuk menyembunyikannya.
  caseStudyRepo: {
    url: "https://github.com/reudintazha-source/data-analytics-portfolio",
    label: "Lihat semua file & dataset di GitHub",
    note: "Bisa dilihat langsung atau di-download"
  },

  caseStudyGroups: ["Excel", "Power BI & Looker", "App Script", "SQL"],

  skillLab: [

    // ---------- Case Study 1 ----------
    {
      title: "SQL Sales Query Playground",
      category: "SQL",
      group: "SQL",
      icon: "fa-database",
      image: "",
      description: "Kumpulan query SQL (window functions, CTE, join bertingkat) untuk menjawab pertanyaan bisnis seperti top customer per region dan tren penjualan bulanan.",
      tools: "PostgreSQL, CTE, Window Functions",
      metrics: "",
      actionsTaken: [],
      businessImpact: [],
      videoUrl: "",
      screenshots: [],
      docs: [],
      demos: []
    },

    // ---------- Case Study 2 ----------
    {
      title: "Telecommunication Monthly vs Annual Churn Dashboard — Power BI",
      category: "Power BI",
      group: "Power BI & Looker",
      icon: "fa-chart-pie",
      image: "https://drive.google.com/file/d/1v6cErG4DZL0QqFXZxczw_wUgHMewDjMM/view?usp=sharing",
      description: "Dashboard menganalisis pengaruh jenis kontrak langganan (bulanan vs tahunan) terhadap tingkat churn.",
      tools: "Power BI, CSV",
      metrics: "Customer Contract | Churn Rate",
      actionsTaken: [
        "Kembangkan strategi untuk mendorong pelanggan dengan skema pembayaran bulanan agar beralih ke paket berlangganan jangka panjang, melalui penawaran menarik, insentif, atau keuntungan tambahan dari langganan tersebut."
      ],
      businessImpact: [
        "Monthly contract memiliki tingkat churn tertinggi sebesar 23%, jauh lebih tinggi dibandingkan annual contract yang hanya sekitar 3%.",
        "Semakin panjang durasi kontrak, semakin rendah tingkat churn. Kontrak 2 tahun memiliki churn terendah sebesar 0,68%.",
        "Monthly contract mendominasi kontribusi churn customer dengan churn share mencapai 89%.",
        "Customer yang churn memiliki rata-rata charge sebesar 4.078, atau 23% lebih tinggi dibandingkan customer yang bertahan."
      ],
      videoUrl: "",
      screenshots: [
        { url: "https://drive.google.com/file/d/1v6cErG4DZL0QqFXZxczw_wUgHMewDjMM/view?usp=sharing", caption: "Dashboard Power BI" }
      ],
      docs: [
        { name: "Dashboard Power BI (PDF)", type: "pdf", url: "https://github.com/reudintazha-source/data-analytics-portfolio/blob/main/Telco%20Monthly%20Vs%20Annualy.pdf" }
      ],
      demos: [
        { name: "Download file .pbix", url: "https://github.com/reudintazha-source/data-analytics-portfolio/raw/main/Telco%20Monthly%20Vs%20Annualy.pbix" },
        { name: "Lihat di GitHub", url: "https://github.com/reudintazha-source/data-analytics-portfolio" }
      ]
    },

    // ---------- Case Study 3 ----------
    {
      title: "Telecommunication Monthly vs Annual Churn Dashboard — Excel",
      category: "Excel",
      group: "Excel",
      icon: "fa-file-excel",
      image: "https://drive.google.com/file/d/1btnWUT_AVj2KP_ixqduzclygE9F5gxVn/view?usp=sharing",
      description: "Dashboard menganalisis pengaruh jenis kontrak langganan (bulanan vs tahunan) terhadap tingkat churn.",
      tools: "Advanced Excel, Pivot Tables, CSV",
      metrics: "42.71% Monthly Churn Rate | 6.76% Annual Churn Rate |23.50% Monthly Churn Share | Average Charge Customer Churn 23% Higher Than Non Churn",
      actionsTaken: ["Kembangkan strategi untuk mendorong pelanggan dengan skema pembayaran bulanan agar beralih ke paket berlangganan jangka panjang, melalui penawaran menarik, insentif, atau keuntungan tambahan dari langganan tersebut.",
                    "Lakukan analisis lebih mendalam untuk memahami alasan di balik keputusan pelanggan untuk berhenti berlangganan—terutama di kalangan pelanggan dengan kontrak jangka panjang untuk mengidentifikasi potensi masalah dan meningkatkan retensi pelanggan."],
      businessImpact: ["Monthly contract memiliki tingkat churn tertinggi sebesar 23%, jauh lebih tinggi dibandingkan annual contract yang hanya sekitar 3%.",
        "Semakin panjang durasi kontrak, semakin rendah tingkat churn. Kontrak 2 tahun memiliki churn terendah sebesar 0,68%.",
        "Monthly contract mendominasi kontribusi churn customer dengan churn share mencapai 89%.",
        "Customer yang churn memiliki rata-rata charge sebesar 4.078, atau 23% lebih tinggi dibandingkan customer yang bertahan."],
      videoUrl: "https://youtu.be/JeSNd2kDngU",
      screenshots: [
        { url: "https://drive.google.com/file/d/1btnWUT_AVj2KP_ixqduzclygE9F5gxVn/view?usp=sharing", caption: "Halaman Dashboard" }
      ],
      docs: [
        { name: "Slide Presentasi", type: "ppt", url: "https://docs.google.com/presentation/d/1llw-1gj8OIlINl7yMx62Fr-55KaLJ1ym/edit?usp=sharing&ouid=104429577954838799593&rtpof=true&sd=true" },
        { name: "Dashboard Excel", type: "sheet", url: "https://github.com/reudintazha-source/data-analytics-portfolio/blob/main/Book1Telco%20dashboar%20practice.xlsx" }
      ],
      demos: [
        { name: "Lihat di GitHub", url: "https://github.com/reudintazha-source/data-analytics-portfolio" }
      ]
    },

    // ---------- Case Study 4 ----------
    {
      title: "Dynamic Operational Profitability & Marketing Efficiency Dashboard",
  category: "Excel",
  group: "Excel",
  icon: "fa-table",
  image: "",
  previewUrl: "",
  description: "Dashboard operasional berbasis Excel dengan filter dinamis (Channel, Brand, Year, Region, Customer Type) dan conditional formatting untuk memantau loss-making orders, margin, serta rasio marketing spend terhadap net profit lintas wilayah dan kanal penjualan.",
  tools: "Microsoft Excel, Dynamic Filtering, Conditional Formatting, Data Analysis",
  metrics: "4.31% Loss Rate | -$1.97M Total Loss | 40.54% Gross Margin | 5 Channel Views",
  actionsTaken: [
    "Membangun struktur tabel dinamis berbasis filter (Channel, Brand, Year, Region, Customer Type) untuk evaluasi performa lintas segmen secara cepat.",
    "Menggabungkan metrik operasional order dan kerugian (Total Orders, Loss-making Orders, Loss-making Rate, Average Loss per Order) dengan metrik profitabilitas dan efisiensi pemasaran (Gross Sales, Discount Rate, Net Revenue, Gross/Net Margin, Marketing Spend, dan Cost-to-Profit Ratio).",
    "Menerapkan pewarnaan conditional formatting (hijau, kuning, merah) guna menyoroti area berisiko tinggi seperti tingginya loss-making rate dan lonjakan cost-to-profit ratio di kanal Online."
  ],
  businessImpact: [
    "Memudahkan identifikasi titik kebocoran margin dan kerugian per brand serta channel (seperti lonjakan loss-making rate di kanal Online pada brand tertentu).",
    "Membantu pemangku kepentingan membandingkan efisiensi biaya pemasaran antar channel (Distributor, Modern Trade, Online, Wholesale) serta antar region dan negara.",
    "Menyediakan satu tampilan terpusat untuk memantau kesehatan margin dan efektivitas promosi sebelum mengambil keputusan operasional lanjutan."
  ],
      videoUrl: "",
      screenshots: [ { url: "https://drive.google.com/file/d/1OjClq4LJuqxMp7dmRymKMCYHe5jgvfAQ/view?usp=sharing", caption: "Halaman Dashboard" }],
      docs: [],
      demos: [{ name: "Lihat di GitHub", url: "https://github.com/reudintazha-source/Porto-Case-Analysist-Profitable-Marketing" }]
    },

    // ---------- Case Study 5 ----------
    {
      title: "Automated Reporting Bot",
      category: "App Script",
      group: "App Script",
      icon: "fa-code",
      image: "",
      description: "Google Apps Script yang menyusun & mengirim ringkasan laporan mingguan otomatis ke email tim setiap Senin pagi.",
      tools: "Google Apps Script, Gmail API, Google Sheets",
      metrics: "",
      actionsTaken: [],
      businessImpact: [],
      videoUrl: "",
      screenshots: [],
      docs: [],
      demos: []
    }
  ],

  /* ======================================================================
     7. CERTIFICATES (sertifikat kursus online)
     ----------------------------------------------------------------------
     Selama array ini kosong, section "Certificates" TIDAK muncul di website.
     Begitu ada minimal satu sertifikat, section otomatis tampil.

     Template satu sertifikat (hapus // lalu isi, taruh di dalam [ ]):

       {
         title: "Nama Sertifikat",                  // WAJIB
         issuer: "Penyelenggara",                   // opsional
         date: "Agustus 2026",                      // opsional
         description: "Apa yang dipelajari.",       // opsional
         url: "https://drive.google.com/file/d/FILE_ID/view?usp=sharing"
              // link PDF sertifikat. Kosong = kartu tanpa tombol.
              // Boleh path di repo: "certificates/nama-file.pdf"
         pdf: "https://drive.google.com/file/d/FILE_ID/view?usp=sharing"
              // opsional: PDF langsung tampil di kartu (berwatermark, tanpa klik).
              // Drive: Bagikan -> "Siapa saja yang memiliki link" -> Viewer, lalu
              // di menu titik tiga (Share settings) MATIKAN "Viewers can download".
         image: "https://drive.google.com/file/d/FILE_ID/view?usp=sharing"
              // opsional: FOTO/SCREENSHOT dokumen (JPG/PNG), tampil sebagai
              // pratinjau BERWATERMARK di kartu (sulit dipakai ulang orang lain).
              // Untuk paklaring/dokumen sensitif: isi image saja, KOSONGKAN url.
       },
     ====================================================================== */
  // Teks watermark yang menimpa pratinjau dokumen (image) di atas:
  documentWatermark: "© Reudinta Zesha · Portfolio only",

  certificates: [
    {
      title: "CSCMP Supply Chain Foundations:The Essentials Professional Certificate",
      issuer: "the Council of Supply Chain Management Professionals",
      date: "October 2026",
      description: "the Council of Supply Chain Management Professionals (CSCMP) a number of certifications and foundational exams.  CSCMP supply chain foundation exam on LinkedIn",
      url: "https://drive.google.com/file/d/1gkjPny7_cWtGQs-wMzRAS-X8IWuZQDGg/view?usp=sharing"
    },
    {
      title: "Business Analysis: Essential Tools and Techniques 2021",
      issuer: "IIBA International Institute of Business Analysis",
      date: "October 2026",
      description: "Business Analysis course with IIBA (Global association defines standards for the business analysis profession. It certifies individuals at all career stages and provides resources for teams, academics, and trainers)",
      url: "https://www.linkedin.com/learning/certificates/1fd5ab0f235eb0b007f44365b950766bf087e89f5bf419742a15ecea774889ed?trk=share_certificate"
    },
     {
      title: "Advanced Excel for Automation",
      issuer: "Linked learning",
      date: "Desember 2026",
      description: "Learn how to use Power Query and Power Pivot to easily automate data pipelines, and Macros to streamline repetitive tasks. Discover how to automate data transformation and modeling, enabling more efficient and insightful data analysis",
      url: "https://drive.google.com/file/d/1Z4YsP4SXScpSgWFWRV8dmZQKO7Yf6bf9/view?usp=sharing"
    },
    {
      title: "Intermediate SQL",
      issuer: "Datacamp",
      date: "March 2026",
      description: "I strengthened my understanding of SQL concepts, including data filtering, aggregate functions, grouping, sorting, and writing cleaner queries.",
      url: "https://drive.google.com/file/d/1P5M50GJwFtityDY2ht65zE85DdnW8-hp/view?usp=sharing"
    },
      {
      title: "Data Visualization in Power BI",
      issuer: "Datacamp",
      date: "December 2026",
      description: "Create Insightful Visualizations Power BI has extraordinary visuals that can be used in reports and dashboards. In this Power BI course, you’ll learn to create insightful visualizations through built-in and customized charts and conditional formatting",
      url: "https://drive.google.com/file/d/1Zd5TNHqrsEXOxS2lwbUytLZNSgEK-w-N/view?usp=sharing"
    },
    // ---- Sertifikat magang & paklaring (PDF tampil langsung, berwatermark) ----
    {
      title: "Sertifikat Magang – PT Garudafood Putra Putri Jaya Tbk",
      issuer: "PT Garudafood Putra Putri Jaya Tbk",
      date: "2025",
      description: "Magang sebagai Distribution Development selama 6 bulan.",
      pdf: "https://drive.google.com/file/d/19tjIkNj9ONjQwrZO3ftxT_4icujn2Pq5/view?usp=sharing",
      url: ""
    },
    {
      title: "Paklaring – PT. Nusantara Ekspres Kilat (SPX Express)",
      issuer: "PT. Nusantara Ekspres Kilat (SPX Express)",
      date: "2026",
      description: "Surat keterangan pengalaman kerja sebagai Inventory Analyst, dengan pengalaman dalam pengelolaan dan monitoring inventory serta aktivitas operasional.",
      pdf: "https://drive.google.com/file/d/1DtJdwiPwu6atgghRz0sFdYcT2I0KSCji/view?usp=sharing",
      url: ""
    }
  ],


  /* ======================================================================
     8. SKILLS · WORKFLOW · FOOTER
     ====================================================================== */
  /* ---- 8a. TOOLS (chip dengan logo) --------------------------------------
     Satu baris = satu tool.
       name : nama tool
       logo : nama logo bawaan (googlesheets, googleappsscript, excel, powerbi,
              looker, qgis, sql, pivot, python, laravel, github, gmail, mysql)
              ATAU link gambar sendiri ("https://.../logo.png" / "images/logo.svg")
              Kosongkan "" bila tidak ada -> otomatis pakai icon.
       icon : ikon cadangan (Font Awesome) bila logo kosong / gagal dimuat.
     ------------------------------------------------------------------------ */
  skills: [
    { name: "Google Apps Script",  logo: "googleappsscript", icon: "fa-code" },
    { name: "Google Sheets",       logo: "googlesheets",     icon: "fa-table" },
    { name: "Excel",               logo: "excel",            icon: "fa-file-excel" },
    { name: "SQL",                 logo: "sql",              icon: "fa-database" },
    { name: "QGIS",                logo: "qgis",             icon: "fa-map-location-dot" },
    { name: "Power BI",            logo: "powerbi",          icon: "fa-chart-pie" },
    { name: "Looker Studio",       logo: "looker",           icon: "fa-chart-column" },
    { name: "Pivot Tables & OLAP", logo: "pivot",            icon: "fa-layer-group" }
  ],

  /* ---- 8b. SKILLS / KOMPETENSI (dikelompokkan, tanpa logo) ----------------
     Satu kelompok = satu kartu. Kelompok dengan items kosong [] tidak tampil.
     Tambah item: tulis "Nama skill", di dalam [ ] dan pisahkan dengan koma.
     ------------------------------------------------------------------------ */
  skillGroups: [
    {
      title: "Data Analysis",
      icon: "fa-magnifying-glass-chart",
      items: [
        "Data Cleaning",
        "Root Cause Analysis",
        "KPI Analysis",
        "Trend Analysis",
        "Incentive Analysis",
        "Data Monitoring"
      ]
    },
    {
      title: "BI & Data Visualization",
      icon: "fa-chart-pie",
      items: [
        "Power BI",
        "Dashboard Development",
        "KPI Reporting",
        "Looker Studio",          // tambahan dari saya (ada di Case Study) - hapus jika tidak mau
        "Excel Dashboard"         // tambahan dari saya (ada di Case Study)
      ]
    },
    {
      title: "Automation & Systems",   // tambahan dari saya, berdasarkan Apps Script & proyek Laravel
      icon: "fa-gears",
      items: [
        "Google Apps Script Automation",
        "Reporting Automation",
        "Web App (Laravel & MySQL)"
      ]
    },
    {
      title: "Supply Chain & Operations",   // tambahan dari saya, berdasarkan Experience & Academic
      icon: "fa-truck-fast",
      items: [
        "Operations Monitoring",
        "Lean Manufacturing",
        "Value Stream Mapping",
        "Operations Research"
      ]
    }
  ],

  workflow: [
    {
      number: "01",
      title: "Understand & Analyze",
      description: "Deeply exploring operational bottlenecks, database structures, and mapping out system workflows."
    },
    {
      number: "02",
      title: "Develop & Automate",
      description: "Building automation scripts, advanced formulas, and interactive visualizations to ensure data is management-ready."
    },
    {
      number: "03",
      title: "Handover & Refine",
      description: "Providing system documentation, team training, and continuous feature refinement to maintain peak performance."
    }
  ],

  footerText: "Discover the perfect design approach tailored to your needs, blending logic, structured analytics, and seamless automation.",
  footerYear: "2026"
};
