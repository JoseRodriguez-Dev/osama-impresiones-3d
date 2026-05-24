const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

window.addEventListener("scroll", () => {
  if (!navbar) return;
  navbar.style.background = window.scrollY > 40 ? "rgba(7, 11, 9, .98)" : "rgba(7, 11, 9, .9)";
});

if (hamburger && mobileMenu) {
  hamburger.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(open));
  });
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });
}

const slider = document.getElementById("heroSlider");
if (slider) {
  const slides = [...slider.querySelectorAll(".slide")];
  const dots = [...slider.querySelectorAll(".sdot")];
  let current = 0;
  const show = (index) => {
    slides[current].classList.remove("active");
    dots[current].classList.remove("active");
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("active");
    dots[current].classList.add("active");
  };
  document.getElementById("sliderPrev")?.addEventListener("click", () => show(current - 1));
  document.getElementById("sliderNext")?.addEventListener("click", () => show(current + 1));
  dots.forEach((dot, index) => dot.addEventListener("click", () => show(index)));
  setInterval(() => show(current + 1), 5200);
}

document.querySelectorAll(".faq-item").forEach((item) => {
  const button = item.querySelector(".faq-question");
  const icon = item.querySelector(".faq-icon");
  button?.addEventListener("click", () => {
    const wasOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach((other) => {
      other.classList.remove("open");
      const otherIcon = other.querySelector(".faq-icon");
      if (otherIcon) otherIcon.textContent = "+";
    });
    if (!wasOpen) {
      item.classList.add("open");
      if (icon) icon.textContent = "−";
    }
  });
});