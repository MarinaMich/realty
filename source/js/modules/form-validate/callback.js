
const baseSuccessCallback = (event) => {
  event.preventDefault();
  // В данном колбеке бэкендер, либо разработчик при необходимости будет писать запрос на отправку формы на сервер и обрабатывать возможные ошибки или успешную отправку формы на сервер
  // Получаем форму из события
  const form = event.target;

  // Получаем данные из формы
  const name = form.querySelector('#name').value;
  const phone = form.querySelector('#phone').value;
  // const feedback = Object.fromEntries(form);

  // Отправляем данные на сервер с помощью fetch
  fetch('/send-email', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({name, phone}),
  })
      .then((response) => response.json())
      .then((data) => {
        console.log('Сообщение отправлено:', data);
      })
      .catch((error) => {
        console.error('Ошибка при отправке сообщения:', error);
      });
};

const baseErrorCallback = (event) => {
  event.preventDefault();
  // Данный коллбек используется при необходимости выполнить какое-либо действие помимо показа ошибок при попытке отправить неккорректные данные, он не связан с запросами на сервер
};

export const callbacks = {
  base: {
    // Сбросс формы
    reset: true,
    // Таймаут сброса формы
    resetTimeout: 500,
    successCallback: baseSuccessCallback,
    errorCallback: baseErrorCallback,
  },
};
