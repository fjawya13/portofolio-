const logos = [
  {
    id: 1,
    title: "Steel Jaw",
    tagline: "Hardcore Band Identity",
    category: "Band & Musik",
    meaning: "Tipografi tegas dan tajam dengan sudut agresif merepresentasikan energi mentah, keberanian, dan sikap anti-mainstream dari musik hardcore punk.",
    usage: "Merchandise (kaos, patch, hoodie), visual videotron panggung, sampul rilisan musik, dan branding media sosial (@steeljaw.cult).",
    colors: [
      { hex: "#05C2AC", name: "Neon Cyan" },
      { hex: "#0D1117", name: "Obsidian" },
      { hex: "#F8FAFC", name: "Pure Chalk" }
    ],
    svg: `<svg viewBox="0 0 120 120" class="w-full h-full">
      <rect x="8" y="8" width="104" height="104" rx="18" fill="#090B0E" stroke="#05C2AC" stroke-width="3"/>
      <path d="M26 42 L42 28 L60 42 L78 28 L94 42 L84 82 L60 94 L36 82 Z" fill="none" stroke="#F8FAFC" stroke-width="5" stroke-linejoin="round"/>
      <path d="M40 58 L50 70 L60 58 L70 70 L80 58" fill="none" stroke="#05C2AC" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  },
  {
    id: 2,
    title: "CINEBITES ID",
    tagline: "Cinematic ASMR Culinary Brand",
    category: "Kuliner & F&B",
    meaning: "Perpaduan ikon aperture kamera dengan siluet mangkuk/gigitan melambangkan eksplorasi kuliner hidden-gem yang disajikan secara sinematik dan menggugah selera.",
    usage: "Watermark video TikTok/Reels/YouTube, foto profil kanal, stiker kemasan kolaborasi UMKM, dan bumper pembuka video.",
    colors: [
      { hex: "#F59E0B", name: "Warm Amber" },
      { hex: "#111827", name: "Charcoal" },
      { hex: "#EF4444", name: "Spice Red" }
    ],
    svg: `<svg viewBox="0 0 120 120" class="w-full h-full">
      <circle cx="60" cy="60" r="46" fill="#111827" stroke="#F59E0B" stroke-width="4"/>
      <path d="M35 64 C35 80 85 80 85 64 Z" fill="#F59E0B"/>
      <circle cx="60" cy="46" r="14" fill="none" stroke="#EF4444" stroke-width="4"/>
      <circle cx="60" cy="46" r="5" fill="#F8FAFC"/>
    </svg>`
  },
  {
    id: 3,
    title: "VENA NEXUS",
    tagline: "AI Agent & Local Web Tool",
    category: "Tech & Digital",
    meaning: "Simpul jaringan simetris yang saling terhubung menggambarkan integrasi cerdas berbagai agen AI untuk otomatisasi coding, desain, dan workflow kreatif.",
    usage: "Ikon aplikasi web lokal, header dashboard VS Code, dokumentasi proyek, dan presentasi teknologi.",
    colors: [
      { hex: "#05C2AC", name: "Cyber Teal" },
      { hex: "#6366F1", name: "Electric Indigo" },
      { hex: "#090B0E", name: "Deep Space" }
    ],
    svg: `<svg viewBox="0 0 120 120" class="w-full h-full">
      <polygon points="60,14 100,37 100,83 60,106 20,83 20,37" fill="#090B0E" stroke="#6366F1" stroke-width="4"/>
      <line x1="60" y1="14" x2="60" y2="106" stroke="#05C2AC" stroke-width="3" opacity="0.6"/>
      <line x1="20" y1="37" x2="100" y2="83" stroke="#05C2AC" stroke-width="3" opacity="0.6"/>
      <line x1="100" y1="37" x2="20" y2="83" stroke="#05C2AC" stroke-width="3" opacity="0.6"/>
      <circle cx="60" cy="60" r="11" fill="#05C2AC"/>
    </svg>`
  },
  {
    id: 4,
    title: "AYAM SEGAR MBAK TYAS",
    tagline: "Poultry Business Emblem",
    category: "Kuliner & F&B",
    meaning: "Komposisi emblem melingkar yang ramah dan tepercaya mencerminkan kesegaran produk, kualitas higienis, serta kedekatan usaha lokal dengan pelanggan.",
    usage: "Spanduk kios, daftar menu horizontal, stiker kemasan plastik/box, dan materi promosi WhatsApp Business.",
    colors: [
      { hex: "#DC2626", name: "Fresh Red" },
      { hex: "#FACC15", name: "Golden Yellow" },
      { hex: "#FFFBEB", name: "Cream White" }
    ],
    svg: `<svg viewBox="0 0 120 120" class="w-full h-full">
      <circle cx="60" cy="60" r="48" fill="#DC2626" stroke="#FACC15" stroke-width="4"/>
      <circle cx="60" cy="60" r="39" fill="none" stroke="#FFFBEB" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text x="60" y="56" text-anchor="middle" fill="#FFFBEB" font-size="16" font-weight="800" font-family="Space Grotesk, sans-serif">AYAM</text>
      <text x="60" y="75" text-anchor="middle" fill="#FACC15" font-size="13" font-weight="700" font-family="Space Grotesk, sans-serif">SEGAR</text>
    </svg>`
  },
  {
    id: 5,
    title: "WKK8",
    tagline: "Minimalist Typographic Wordmark",
    category: "Tipografi",
    meaning: "Pendekatan geometris solid dengan potongan diagonal modern menciptakan identitas yang ringkas, mudah diingat, dan kuat di ukuran kecil maupun besar.",
    usage: "Favicon website, banner promosi digital, winner slips, watermark aset grafis, dan merchandise.",
    colors: [
      { hex: "#A855F7", name: "Metallic Purple" },
      { hex: "#0F172A", name: "Slate Dark" },
      { hex: "#E2E8F0", name: "Silver Mist" }
    ],
    svg: `<svg viewBox="0 0 120 120" class="w-full h-full">
      <rect x="10" y="25" width="100" height="70" rx="14" fill="#0F172A" stroke="#A855F7" stroke-width="3"/>
      <text x="60" y="69" text-anchor="middle" fill="#E2E8F0" font-size="28" font-weight="800" letter-spacing="2" font-family="Space Grotesk, sans-serif">WKK8</text>
    </svg>`
  },
  {
    id: 6,
    title: "DAJU9",
    tagline: "Bold Geometric Logotype",
    category: "Tipografi",
    meaning: "Konstruksi huruf tebal tanpa ornamen berlebih memberikan kesan cepat, presisi, dan profesional untuk platform digital berkecepatan tinggi.",
    usage: "Header situs web, materi kampanye CRM, avatar media sosial, dan identitas visual produk digital.",
    colors: [
      { hex: "#F97316", name: "Vibrant Orange" },
      { hex: "#18181B", name: "Carbon Black" },
      { hex: "#FFFFFF", name: "Crisp White" }
    ],
    svg: `<svg viewBox="0 0 120 120" class="w-full h-full">
      <rect x="10" y="25" width="100" height="70" rx="14" fill="#18181B" stroke="#F97316" stroke-width="3"/>
      <text x="60" y="69" text-anchor="middle" fill="#F97316" font-size="24" font-weight="800" letter-spacing="2" font-family="Space Grotesk, sans-serif">DAJU9</text>
    </svg>`
  }
];

const categories = ["Semua", "Band & Musik", "Kuliner & F&B", "Tech & Digital", "Tipografi"];
let activeCategory = "Semua";

const filterContainer = document.getElementById("filter-container");
const stage = document.getElementById("floating-stage");
const detailModal = document.getElementById("detail-modal");
const detailModalBox = document.getElementById("detail-modal-box");
const addModal = document.getElementById("add-modal");
const toast = document.getElementById("toast");

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.remove("opacity-0", "translate-y-2");
  toast.classList.add("opacity-100", "translate-y-0");
  setTimeout(() => {
    toast.classList.remove("opacity-100", "translate-y-0");
    toast.classList.add("opacity-0", "translate-y-2");
  }, 1800);
}

function renderFilters() {
  filterContainer.innerHTML = "";
  categories.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = `filter-btn px-3 py-1.5 rounded-lg text-xs cursor-pointer ${cat === activeCategory ? "active" : "text-slate-300 hover:bg-white/5"}`;
    btn.textContent = cat;
    btn.onclick = () => {
      activeCategory = cat;
      renderFilters();
      renderCards();
    };
    filterContainer.appendChild(btn);
  });
}

function renderCards() {
  stage.innerHTML = "";
  const filtered = activeCategory === "Semua" ? logos : logos.filter(l => l.category === activeCategory);

  filtered.forEach((item, idx) => {
    const card = document.createElement("div");
    card.className = "logo-card rounded-2xl p-6 flex flex-col items-center text-center cursor-pointer relative group";
    card.style.setProperty("--float-dur", `${4.5 + (idx % 3) * 0.8}s`);
    card.style.setProperty("--float-delay", `${idx * 0.25}s`);

    const previewContent = item.imageUrl
      ? `<img src="${item.imageUrl}" alt="${item.title}" class="w-full h-full object-contain rounded-xl" />`
      : item.svg;

    const dots = item.colors.map(c =>
      `<span class="w-3 h-3 rounded-full border border-white/20" style="background:${c.hex}" title="${c.hex}"></span>`
    ).join("");

    card.innerHTML = `
      <span class="text-[10px] uppercase tracking-widest text-[#05C2AC] bg-[#05C2AC]/10 border border-[#05C2AC]/25 px-2.5 py-0.5 rounded-full mb-4">
        ${item.category}
      </span>
      <div class="w-28 h-28 mb-4 transition-transform duration-300 group-hover:scale-110">
        ${previewContent}
      </div>
      <h3 class="text-lg font-bold text-white group-hover:text-[#05C2AC] transition" style="font-family: 'Space Grotesk', sans-serif;">
        ${item.title}
      </h3>
      <p class="text-xs text-slate-400 mt-1 line-clamp-2">${item.tagline}</p>
      <div class="flex items-center gap-1.5 mt-4">${dots}</div>
      <div class="mt-4 text-[11px] font-medium text-slate-400 group-hover:text-white transition flex items-center gap-1">
        Lihat Detail →
      </div>
    `;

    // 3D Tilt effect on hover
    card.addEventListener("mousemove", e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y / rect.height) - 0.5) * -14;
      const rotateY = ((x / rect.width) - 0.5) * 14;
      card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });

    card.addEventListener("click", () => openDetailModal(item));
    stage.appendChild(card);
  });
}

function openDetailModal(item) {
  document.getElementById("modal-category").textContent = item.category;
  document.getElementById("modal-title").textContent = item.title;
  document.getElementById("modal-tagline").textContent = item.tagline;
  document.getElementById("modal-meaning").textContent = item.meaning;
  document.getElementById("modal-usage").textContent = item.usage;

  const previewEl = document.getElementById("modal-logo-preview");
  previewEl.innerHTML = item.imageUrl
    ? `<img src="${item.imageUrl}" alt="${item.title}" class="w-full h-full object-contain" />`
    : item.svg;

  const colorsEl = document.getElementById("modal-colors");
  colorsEl.innerHTML = "";
  item.colors.forEach(c => {
    const chip = document.createElement("button");
    chip.className = "flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs transition cursor-pointer";
    chip.innerHTML = `
      <span class="w-4 h-4 rounded-full border border-white/25" style="background:${c.hex}"></span>
      <span class="font-mono text-slate-200">${c.hex}</span>
      ${c.name ? `<span class="text-slate-400 hidden sm:inline">(${c.name})</span>` : ""}
    `;
    chip.onclick = () => {
      navigator.clipboard.writeText(c.hex);
      showToast(`Warna ${c.hex} berhasil disalin!`);
    };
    colorsEl.appendChild(chip);
  });

  detailModal.classList.remove("hidden");
  detailModal.classList.add("flex");
  requestAnimationFrame(() => {
    detailModal.classList.remove("opacity-0");
    detailModalBox.classList.remove("scale-95");
    detailModalBox.classList.add("scale-100");
  });
}

function closeDetailModal() {
  detailModal.classList.add("opacity-0");
  detailModalBox.classList.remove("scale-100");
  detailModalBox.classList.add("scale-95");
  setTimeout(() => {
    detailModal.classList.add("hidden");
    detailModal.classList.remove("flex");
  }, 250);
}

document.getElementById("close-detail-modal").onclick = closeDetailModal;
detailModal.addEventListener("click", e => {
  if (e.target === detailModal) closeDetailModal();
});

// Add Logo Modal
document.getElementById("open-add-modal").onclick = () => {
  addModal.classList.remove("hidden");
  addModal.classList.add("flex");
};
document.getElementById("close-add-modal").onclick = () => {
  addModal.classList.add("hidden");
  addModal.classList.remove("flex");
};
addModal.addEventListener("click", e => {
  if (e.target === addModal) {
    addModal.classList.add("hidden");
    addModal.classList.remove("flex");
  }
});

document.getElementById("add-logo-form").addEventListener("submit", e => {
  e.preventDefault();
  const title = document.getElementById("input-title").value.trim();
  const category = document.getElementById("input-category").value;
  const meaning = document.getElementById("input-meaning").value.trim();
  const usage = document.getElementById("input-usage").value.trim();
  const rawColors = document.getElementById("input-colors").value.split(",").map(s => s.trim()).filter(Boolean);
  const colors = rawColors.map(hex => ({ hex: hex.startsWith("#") ? hex : "#" + hex, name: "" }));
  const fileInput = document.getElementById("input-file");

  const finalizeAdd = (imageUrl) => {
    logos.unshift({
      id: Date.now(),
      title,
      tagline: "Karya Kustom",
      category,
      meaning,
      usage,
      colors,
      imageUrl,
      svg: !imageUrl ? `<svg viewBox="0 0 120 120" class="w-full h-full"><rect x="10" y="10" width="100" height="100" rx="20" fill="#111827" stroke="${colors[0]?.hex || '#05C2AC'}" stroke-width="4"/><text x="60" y="68" text-anchor="middle" fill="#fff" font-size="22" font-weight="700">${title.slice(0, 3).toUpperCase()}</text></svg>` : null
    });
    activeCategory = "Semua";
    renderFilters();
    renderCards();
    e.target.reset();
    addModal.classList.add("hidden");
    addModal.classList.remove("flex");
    showToast(`Logo "${title}" ditambahkan!`);
  };

  if (fileInput.files && fileInput.files[0]) {
    const reader = new FileReader();
    reader.onload = ev => finalizeAdd(ev.target.result);
    reader.readAsDataURL(fileInput.files[0]);
  } else {
    finalizeAdd(null);
  }
});

// Subtle Particle Canvas Background
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

for (let i = 0; i < 45; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.8 + 0.5,
    dx: (Math.random() - 0.5) * 0.35,
    dy: (Math.random() - 0.5) * 0.35,
    a: Math.random() * 0.45 + 0.1
  });
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.x += p.dx;
    p.y += p.dy;
    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(5, 194, 172, ${p.a})`;
    ctx.fill();
  });
  requestAnimationFrame(animateParticles);
}

renderFilters();
renderCards();
animateParticles();
