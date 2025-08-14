export const dropdown = () => {
  const itemsMenu = document.querySelectorAll('.main-nav__item');

  // Удаляем класс 'active' у всех кнопок
  const cancelActivity = () => {
    itemsMenu.forEach((item) => {
      const btn = item.querySelector('.main-nav__btn');
      const submenu = item.querySelector('.main-nav__sublist');
      btn.classList.remove('active');
      btn.setAttribute('aria-expanded', 'false');
      submenu.setAttribute('aria-hidden', 'true');
      const menuLinks = submenu.querySelectorAll('.sublist__link');
      menuLinks.forEach((link) => link.setAttribute('tabindex', '-1'));
    });
  };

  // открытие и закрытие выпадающих списков меню
  const handleClick = (btn, submenu) => {
    cancelActivity();

    btn.classList.add('active');
    btn.setAttribute('aria-expanded', 'true');
    submenu.setAttribute('aria-hidden', 'false');
    const menuLinks = submenu.querySelectorAll('.sublist__link');
    menuLinks.forEach((link) => link.setAttribute('tabindex', '0'));
  };

  // Закрытие списка при клике по ссылке
  const handleLinkClick = (btn, submenu) => {
    btn.classList.remove('active');
    btn.setAttribute('aria-expanded', 'false');
    submenu.setAttribute('aria-hidden', 'true');
    const menuLinks = submenu.querySelectorAll('.sublist__link');
    menuLinks.forEach((link) => link.setAttribute('tabindex', '-1'));
  };

  itemsMenu.forEach((item) => {
    const btn = item.querySelector('.main-nav__btn');
    const submenu = item.querySelector('.main-nav__sublist');

    btn.addEventListener('click', () => handleClick(btn, submenu));

    submenu.addEventListener('click', (event) => {
      if (event.target.classList.contains('sublist__link')) {
        handleLinkClick(btn, submenu);
      }
    });
  });

  // Закрытие списка при клике в любом месте страницы
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.main-nav')) {
      itemsMenu.forEach((item) => {
        const btn = item.querySelector('.main-nav__btn');
        const submenu = item.querySelector('.main-nav__sublist');
        btn.classList.remove('active');
        btn.setAttribute('aria-expanded', 'false');
        submenu.setAttribute('aria-hidden', 'true');
        const menuLinks = submenu.querySelectorAll('.sublist__link');
        menuLinks.forEach((link) => link.setAttribute('tabindex', '-1'));
      });
    }
  });
};
