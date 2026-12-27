const filterButtons = document.querySelectorAll(".filter-button");
const galleryCards = document.querySelectorAll(".gallery-card");
const galleryImages = document.querySelectorAll(".gallery-card img");
const lightbox = document.querySelector("#gallery-lightbox");
const lightboxImage = lightbox.querySelector(".lightbox-image");
const lightboxCaption = lightbox.querySelector(".lightbox-caption");
const lightboxClose = lightbox.querySelector(".lightbox-close");
const legalModal = document.querySelector("#legal-modal");
const legalTrigger = document.querySelector(".legal-trigger");
const modalClose = document.querySelector(".modal-close");
let activeGalleryImage;

const applyGalleryFilter = (category) => {
  galleryCards.forEach((card) => {
    card.hidden = category !== "tout" && card.dataset.category !== category;
  });
};

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    applyGalleryFilter(category);
  });
});

applyGalleryFilter(document.querySelector(".filter-button.is-active").dataset.filter);

const openLightbox = (image) => {
  activeGalleryImage = image;
  lightboxImage.src = image.currentSrc || image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = image.closest(".gallery-card").querySelector("h3").textContent;
  lightbox.showModal();
};

galleryImages.forEach((image) => {
  image.tabIndex = 0;
  image.setAttribute("role", "button");
  image.setAttribute("aria-haspopup", "dialog");
  image.setAttribute("aria-label", `Agrandir : ${image.alt}`);
  image.addEventListener("click", () => openLightbox(image));
  image.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox(image);
    }
  });
});

lightboxClose.addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.open) {
    event.preventDefault();
    lightbox.close();
  }
});
lightbox.addEventListener("close", () => activeGalleryImage.focus());

legalTrigger.addEventListener("click", () => legalModal.showModal());
modalClose.addEventListener("click", () => legalModal.close());
legalModal.addEventListener("click", (event) => {
  if (event.target === legalModal) legalModal.close();
});
legalModal.addEventListener("close", () => legalTrigger.focus());

document.querySelector("#current-year").textContent = new Date().getFullYear();

// Carrousel automatique du hero (images issues de la galerie)
const heroCarousel = document.querySelector(".hero-carousel");

if (heroCarousel) {
  const seen = new Set([heroCarousel.querySelector(".hero-slide").getAttribute("src")]);
  const sources = [];

  galleryImages.forEach((image) => {
    const src = image.getAttribute("src");
    if (!seen.has(src)) {
      seen.add(src);
      sources.push({ src, alt: image.alt });
    }
  });

  sources.forEach(({ src, alt }) => {
    const slide = document.createElement("img");
    slide.className = "hero-slide";
    slide.loading = "lazy";
    slide.alt = "";
    slide.dataset.alt = alt;
    slide.src = src;
    heroCarousel.appendChild(slide);
  });

  const slides = heroCarousel.querySelectorAll(".hero-slide");
  let heroIndex = 0;

  setInterval(() => {
    slides[heroIndex].classList.remove("is-active");
    heroIndex = (heroIndex + 1) % slides.length;
    slides[heroIndex].classList.add("is-active");
  }, 4000);
}
