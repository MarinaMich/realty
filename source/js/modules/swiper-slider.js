/* global Swiper */
function initSwiper() {
  // Проверяем медиа-запрос
  const sliders = Array.from(document.querySelectorAll('[slides-swiper]'));

  // Массив для хранения экземпляров Swiper
  const swipers = [];

  sliders.forEach((slider) => {
    const modelSwiper = new Swiper(slider, {
      direction: 'vertical',
      loop: true,
      spaceBetween: 20,
      slidesPerView: 'auto',
      centeredSlides: true,
      loopedSlides: 1,
      autoplay: {
        delay: 1000,
        disableOnInteraction: false,
      },
      speed: 800,
    });
    swipers.push(modelSwiper); // Добавляем экземпляр Swiper в массив
  });

  // Наблюдатель видимости
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Если элемент виден, запускаем автопрокрутку
        const swiper = swipers.find((s) => s.el === entry.target);
        if (swiper) {
          swiper.autoplay.start();
        }
      } else {
        // Если элемент не виден, останавливаем автопрокрутку
        const swiper = swipers.find((s) => s.el === entry.target);
        if (swiper) {
          swiper.autoplay.stop();
        }
      }
    });
  }, {
    threshold: 0.5, // Процент видимости элемента для срабатывания
  });

  // Наблюдаем за каждым контейнером слайдера
  sliders.forEach((slider) => {
    observer.observe(slider);
  });
}
export {initSwiper};
