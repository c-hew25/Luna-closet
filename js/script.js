// Glide.js carousel
const glide = new Glide(".glide", {
  type: "carousel",
  perView: 3,
  gap: 30,
  breakpoints: {
    768: {
      perView: 1,
    },
    1024: {
      perView: 2,
    },
  },
});

glide.mount();

//AOS scroll animations
AOS.init({
  duration: 900,
  once: true,
});

// GSAP hero animation
gsap.from(".hero-title", {
  y: 40,
  opacity: 0,
  duration: 1,
  ease: "power2.out",
});

gsap.from(".hero-text", {
  y: 30,
  opacity: 0,
  duration: 1,
  delay: 0.3,
  ease: "power2.out",
});

gsap.from(".hero-button", {
  y: 63,
  opacity: 0,
  duration: 0.6,
  delay: 0.25,
  ease: "power2.out",
  clearProps: "all",
});
