document.addEventListener("DOMContentLoaded", () => {
  new Swiper(".testimonials-swiper", {
    slidesPerView: 1,
    spaceBetween: 20,
    grabCursor: true,

    loop: true,            // ✅ всегда есть перелистывание
    watchOverflow: false,  // ✅ не отключится

    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },

    breakpoints: {
      640: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 4,
        spaceBetween: 24,
      },
    },
  });
});
