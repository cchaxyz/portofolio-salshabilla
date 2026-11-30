const tools = [
  "Photoshop",
  "Illustrator",
  "After Effects",
  "Audition",
  "Figma",
  "Canva",
];

const works = [
  {
    id: "nirmana",
    cat: "desain",
    catLabel: "Sebagian Hasil",
    title: "Nirmana & Ilustrasi",
    role: "Ilustrasi & Nirmana",
    images: [
      "assets/nir1.jpeg",
      "assets/nir2.jpeg",
      "assets/nir3.jpeg",
      "assets/nir4.jpeg",
      "assets/i1.jpeg",
      "assets/i2.jpeg",
    ],
    gradient: "linear-gradient(135deg, #1d4ed8, #3b82f6)",
    summary: "Studi tata letak, irama visual, dan harmoni bentuk pada Tugas.",
    desc: "Eksplorasi elemen visual, keseimbangan komposisi, dan irama bentuk untuk Tugas Ke-1 dan Tugas Ke-3 Pendidikan Multimedia UPI.",
    tools: ["Ilustrasi", "Nirmana", "Tugas"],
    link: "",
    figmaUrl: "",
  },
  {
    id: "ambang",
    cat: "animasi",
    catLabel: "Video",
    title: "AMBANG — LIDM 2026",
    role: "Audio Visual",
    images: ["assets/Ambang.png"],
    gradient: "linear-gradient(135deg, #1e3a8a, #2563eb)",
    summary:
      "Karya video digital untuk kompetisi Lomba Inovasi Digital Mahasiswa (LIDM).",
    desc: "Produksi konten video digital untuk ajang LIDM yang memadukan alur cerita visual dan tata audio.",
    tools: ["After Effects", "Capcut", "Videografi"],
    link: "https://youtu.be/xELozZXW09I?si=ZYHIRzu8hUdZsxLv",
    figmaUrl: "",
  },
  {
    id: "desain",
    cat: "desain",
    catLabel: "Desain & UI",
    title: "Desain",
    role: "Desain",
    images: [
      "assets/Visbrand_Caca (6).png",
      "assets/Proposal PBO Health Survivor.png",
      "assets/Sertifikat pemateri ngabers.png",
      "assets/poster ngabers (1).png",
      "assets/s1.png",
      "assets/s2.png",
      "assets/s3.png",
      "assets/s4.png",
      "assets/s5.png",
      "assets/s6.png",
      "assets/s7.png",
    ],
    gradient: "linear-gradient(135deg, #0f2952, #0284c7)",
    summary:
      "Kumpulan karya desain visual, identitas brand, materi publikasi, dan sertifikat kegiatan.",
    desc: "Rangkaian karya desain visual termasuk identitas brand HONG BAO serta publikasi, sertifikat kegiatan NGABERS HIMAPEDIA UPI dan UI.",
    tools: ["Illustrator", "Figma", "Canva"],
    link: "",
    figmaUrl: "",
  },
  {
    id: "biya",
    cat: "animasi",
    catLabel: "Animasi 2D",
    title: "Biya dan Gasing Ajaib",
    role: "Desain Karakter & Animasi",
    images: ["assets/Biya.png"],
    gradient: "linear-gradient(135deg, #2563eb, #60a5fa)",
    summary:
      "Animasi cerita anak bertema permainan tradisional gasing dan motif nusantara.",
    desc: "Perancangan karakter Biya berbusana motif tradisional dalam karya animasi berbasis cerita anak.",
    tools: ["Illustrator", "CSP", "Canva"],
    link: "https://drive.google.com/file/d/1tfy8EUCNuydDf1nei5ZEY2eflFTZaMSW/view?usp=sharing",
    figmaUrl: "",
  },
  {
    id: "topeng",
    cat: "animasi",
    catLabel: "Animasi & Video",
    title: "Kilau Emas di Atas Topeng",
    role: "Tim Produksi Animasi",
    images: ["assets/emas.png"],
    gradient: "linear-gradient(135deg, #0369a1, #38bdf8)",
    summary:
      "Karya animasi bertema seni topeng tradisional bersama tim produksi.",
    desc: "Mengangkat nuansa seni topeng tradisional ke dalam animasi kolaboratif bersama tim produksi.",
    tools: ["Illustrator", "After Effects", "CSP"],
    link: "https://youtu.be/GmSGCHeWeFA",
    figmaUrl: "",
  },
  {
    id: "fotografi",
    cat: "Foto",
    catLabel: "Foto",
    title: "Fotografi",
    role: "Fotografi & Visual Storytelling",
    images: [
      "assets/1.JPG",
      "assets/2.JPG",
      "assets/3-.JPG",
      "assets/4.JPG",
      "assets/5.JPG",
    ],
    gradient: "linear-gradient(135deg, #1e40af, #0ea5e9)",
    summary:
      "Rangkaian 5 foto hasil fotografi dengan eksplorasi komposisi, cahaya, dan cerita visual.",
    desc: "Dokumentasi seri fotografi yang menonjolkan sudut pandang visual, komposisi, dan nuansa ruang.",
    tools: ["Camera", "Snapseed"],
    link: "",
    figmaUrl: "",
  },
  {
    id: "spektrakids",
    cat: "aplikasi",
    catLabel: "Aplikasi & Game",
    title: "SpektraKids",
    role: "TIM (Desain & Programmer)",
    images: ["assets/spektra.png"],
    gradient: "linear-gradient(135deg, #1d4ed8, #0ea5e9)",
    summary:
      "Aplikasi interaktif berbasis game untuk skrining dini buta warna siswa kelas 4 SD.",
    desc: "Dirancang pada mata kuliah Desain Pemrograman Web dengan fitur game seru, mengenal mata, dan laporan hasil skrining ishihara.",
    tools: ["Figma", "Desain Web", "Pemrograman Web"],
    link: "",
    figmaUrl:
      "https://www.figma.com/proto/XKPLXU4XH8BM5ph8eObI62/Kelompok13_SpektraKids_Tugas8HighFidelty?node-id=1-145&starting-point-node-id=1%3A145&scaling=contain&content-scaling=fixed&t=836XzFMdQRFkQ8RR-1",
  },
  {
    id: "rilaxin",
    cat: "aplikasi",
    catLabel: "Aplikasi",
    title: "Rilaxin",
    role: "UI/UX",
    images: ["assets/rilaxin.png"],
    gradient: "linear-gradient(135deg, #0f2952, #2563eb)",
    summary:
      "Aplikasi / proyek interaktif Rilaxin dengan perancangan antarmuka di Figma.",
    desc: "Dikembangkan dalam proyek UAS individu dengan perancangan alur dan antarmuka pengguna di Figma.",
    tools: ["Figma", "Desain UI/UX", "Produksi Multimedia"],
    link: "",
    figmaUrl:
      "https://www.figma.com/proto/nVHhtd8JI08rx3tZ0smbyA/RILAXIN_salshabilla?node-id=6-2&p=f&t=jfyn5odopBJyuHa4-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=6%3A2",
  },
];

let activeCat = "all";
let searchQuery = "";
let currentSlides = [];
let currentSlideIndex = 0;

const grid = document.getElementById("works-grid");
const emptyState = document.getElementById("empty-state");
const modal = document.getElementById("work-modal");
const imgEl = document.getElementById("m-img");
const prevBtn = document.getElementById("slide-prev");
const nextBtn = document.getElementById("slide-next");
const dotsWrap = document.getElementById("slide-dots");

// Render Tools
document.getElementById("tools-container").innerHTML = tools
  .map((t) => `<span class="pill">${t}</span>`)
  .join("");

// Render Works
function renderWorks() {
  const q = searchQuery.toLowerCase().trim();
  const list = works.filter((w) => {
    const matchCat = activeCat === "all" || w.cat === activeCat;
    const matchText =
      !q ||
      w.title.toLowerCase().includes(q) ||
      w.summary.toLowerCase().includes(q) ||
      w.tools.some((t) => t.toLowerCase().includes(q));
    return matchCat && matchText;
  });

  emptyState.hidden = list.length > 0;
  grid.innerHTML = list
    .map((w) => {
      const coverImg = (w.images && w.images[0]) || "";
      const countBadge =
        w.images && w.images.length > 1
          ? `<span class="photo-count">📷 ${w.images.length} foto</span>`
          : "";
      return `
        <article class="work-card" data-id="${w.id}">
          <div class="work-thumb" style="background-image: url('${coverImg}'), ${w.gradient};">
            <span class="work-badge">${w.catLabel}</span>
            ${countBadge}
          </div>
          <div class="work-info">
            <h3>${w.title}</h3>
            <p>${w.summary}</p>
            <span class="work-cta">Lihat detail →</span>
          </div>
        </article>
      `;
    })
    .join("");
}

// Update Slider di Modal
function updateSlide(index) {
  if (!currentSlides.length) return;
  currentSlideIndex = (index + currentSlides.length) % currentSlides.length;

  imgEl.style.display = "block";
  imgEl.src = currentSlides[currentSlideIndex];
  imgEl.onerror = () => {
    imgEl.style.display = "none";
  };

  const hasMultiple = currentSlides.length > 1;
  if (prevBtn) prevBtn.hidden = !hasMultiple;
  if (nextBtn) nextBtn.hidden = !hasMultiple;
  if (dotsWrap) {
    dotsWrap.hidden = !hasMultiple;
    dotsWrap.innerHTML = currentSlides
      .map(
        (_, idx) =>
          `<button type="button" class="slide-dot ${idx === currentSlideIndex ? "active" : ""}" data-idx="${idx}" aria-label="Foto ${idx + 1}"></button>`,
      )
      .join("");
  }
}

if (prevBtn)
  prevBtn.addEventListener("click", () => updateSlide(currentSlideIndex - 1));
if (nextBtn)
  nextBtn.addEventListener("click", () => updateSlide(currentSlideIndex + 1));
if (dotsWrap) {
  dotsWrap.addEventListener("click", (e) => {
    const dot = e.target.closest(".slide-dot");
    if (dot) updateSlide(Number(dot.dataset.idx));
  });
}

document.addEventListener("keydown", (e) => {
  if (!modal.open || currentSlides.length <= 1) return;
  if (e.key === "ArrowLeft") updateSlide(currentSlideIndex - 1);
  if (e.key === "ArrowRight") updateSlide(currentSlideIndex + 1);
});

// Buka Modal
grid.addEventListener("click", (e) => {
  const card = e.target.closest(".work-card");
  if (!card) return;
  const w = works.find((item) => item.id === card.dataset.id);
  if (!w) return;

  currentSlides = w.images || [];
  imgEl.alt = w.title;
  updateSlide(0);

  document.getElementById("m-cat").textContent = w.catLabel;
  document.getElementById("m-title").textContent = w.title;
  document.getElementById("m-role").textContent = w.role;
  document.getElementById("m-desc").textContent = w.desc;
  document.getElementById("m-tools").innerHTML = w.tools
    .map((t) => `<span class="pill">${t}</span>`)
    .join("");

  const buttonsHtml = [];
  if (w.link) {
    buttonsHtml.push(
      `<a href="${w.link}" target="_blank" rel="noopener" class="btn btn-primary">Tonton Video ↗</a>`,
    );
  }
  if (w.figmaUrl) {
    buttonsHtml.push(
      `<a href="${w.figmaUrl}" target="_blank" rel="noopener" class="btn btn-ghost">Buka di Figma ↗</a>`,
    );
  }
  document.getElementById("m-link-wrap").innerHTML = buttonsHtml.join(" ");

  modal.showModal();
});

document
  .getElementById("close-modal")
  .addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});

// Filter & Search
document.getElementById("filter-row").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document
    .querySelectorAll(".chip")
    .forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  activeCat = btn.dataset.cat;
  renderWorks();
});

document.getElementById("search-input").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderWorks();
});

// Tab Switcher (Tentang vs Skills)
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".tab-btn")
      .forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.hidden = true;
      p.classList.remove("active");
    });
    btn.classList.add("active");
    const target = document.getElementById(btn.dataset.tab);
    target.hidden = false;
    target.classList.add("active");
  });
});

// Dark Mode Toggle
document.getElementById("theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Copy Identity + Toast
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

["copy-id-btn", "copy-id-btn-2"].forEach((id) => {
  document.getElementById(id).addEventListener("click", async () => {
    const text =
      "Salshabilla Firdayanti — NIM 2405348 • Pendidikan Multimedia UPI";
    try {
      await navigator.clipboard.writeText(text);
      showToast("Identitas berhasil disalin!");
    } catch {
      showToast(text);
    }
  });
});

renderWorks();
