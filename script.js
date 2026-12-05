const photos = [
  { title: "Quiet coastline", category: "nature", image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1100&q=85", alt: "Ocean waves washing onto a quiet beach" },
  { title: "City geometry", category: "architecture", image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1100&q=85", alt: "Modern city buildings viewed from below" },
  { title: "Mountain escape", category: "travel", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1100&q=85", alt: "Mountain peaks beneath a cloudy sky" },
  { title: "Golden field", category: "nature", image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1100&q=85", alt: "Golden sunlight over a grassy field" },
  { title: "Old town details", category: "architecture", image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1100&q=85", alt: "Architectural details of a historic building" },
  { title: "Desert journey", category: "travel", image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1100&q=85", alt: "Sand dunes in a wide desert landscape" },
  { title: "Forest path", category: "nature", image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1100&q=85", alt: "Sunlight falling through a green forest" },
  { title: "Modern lines", category: "architecture", image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1100&q=85", alt: "Minimal modern white architecture" },
  { title: "Island blue", category: "travel", image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1100&q=85", alt: "Tropical sea beside a sandy island" },
  { title: "Wild flowers", category: "nature", image: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=1100&q=85", alt: "Wildflowers in a sunlit meadow" },
  { title: "European street", category: "architecture", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1100&q=85", alt: "Beautiful old street under evening light" },
  { title: "Open road", category: "travel", image: "https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=1100&q=85", alt: "A scenic road through a mountain landscape" }
];

const grid = document.getElementById("galleryGrid");
const count = document.getElementById("photoCount");
const empty = document.getElementById("emptyState");
const search = document.getElementById("searchInput");
const lightbox = document.getElementById("lightbox");
const viewerImage = document.getElementById("lightboxImage");
const viewerTitle = document.getElementById("lightboxTitle");
const viewerCategory = document.getElementById("lightboxCategory");
let activeFilter = "all";
let visiblePhotos = photos;
let currentIndex = 0;

function renderGallery() {
  const term = search.value.trim().toLowerCase();
  visiblePhotos = photos.filter(photo => {
    const matchesCategory = activeFilter === "all" || photo.category === activeFilter;
    const matchesSearch = `${photo.title} ${photo.category}`.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });

  grid.innerHTML = visiblePhotos.map((photo, index) => `
    <article class="photo-card" tabindex="0" role="button" aria-label="Open ${photo.title}" data-index="${index}">
      <div class="photo-image-wrap">
        <img src="${photo.image}" alt="${photo.alt}" loading="lazy">
      </div>
      <div class="photo-info"><h3>${photo.title}</h3><span>${photo.category}</span></div>
    </article>
  `).join("");

  count.textContent = `${visiblePhotos.length} photograph${visiblePhotos.length === 1 ? "" : "s"}`;
  empty.hidden = visiblePhotos.length !== 0;
}

function openViewer(index) {
  currentIndex = index;
  const photo = visiblePhotos[currentIndex];
  if (!photo) return;
  viewerImage.src = photo.image;
  viewerImage.alt = photo.alt;
  viewerTitle.textContent = photo.title;
  viewerCategory.textContent = photo.category;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("closeLightbox").focus();
}

function closeViewer() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function moveViewer(direction) {
  if (!visiblePhotos.length) return;
  currentIndex = (currentIndex + direction + visiblePhotos.length) % visiblePhotos.length;
  openViewer(currentIndex);
}

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderGallery();
  });
});

search.addEventListener("input", renderGallery);
grid.addEventListener("click", event => {
  const card = event.target.closest(".photo-card");
  if (card) openViewer(Number(card.dataset.index));
});
grid.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") {
    const card = event.target.closest(".photo-card");
    if (card) { event.preventDefault(); openViewer(Number(card.dataset.index)); }
  }
});

document.getElementById("closeLightbox").addEventListener("click", closeViewer);
document.getElementById("prevPhoto").addEventListener("click", () => moveViewer(-1));
document.getElementById("nextPhoto").addEventListener("click", () => moveViewer(1));
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeViewer(); });
document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeViewer();
  if (event.key === "ArrowLeft") moveViewer(-1);
  if (event.key === "ArrowRight") moveViewer(1);
});

renderGallery();
