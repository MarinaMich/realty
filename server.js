import express from 'express';
import bodyParser from 'body-parser';
import nodemailer from 'nodemailer';
// import path from 'path';

const app = express();
app.use(bodyParser.json());

// Настройка CSP
app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy', "default-src 'self'; img-src 'self';");
  next();
});

// Настройка обслуживания статических файлов
app.use(express.static('build'));

// Маршрут для корня
app.get('/', (req, res) => {
  res.sendFile('build/index.html');
});

// Настройка nodemailer
const transporter = nodemailer.createTransport({
  host: 'smtp.yandex.ru',
  port: 465,
  secure: true,
  auth: {
    user: 'mar7995@yandex.ru',
    pass: 'sjkmnhooqiojbupo',
  },
});

app.post('/send-email', (req, res) => {
  const {name, phone} = req.body;

  // Создание письма
  const mailOptions = {
    from: 'mar7995@yandex.ru',
    to: 'mar7995@yandex.ru',
    subject: 'Сообщение с сайта',
    text: `Имя: ${name}\nEmail: ${phone}`,
  };

  // Отправка письма
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('Ошибка при отправке письма:', error);
      res.status(500).json({message: 'Ошибка при отправке письма'});
    } else {
      console.log('Письмо отправлено:', info.response);
      res.status(200).json({message: 'Письмо отправлено успешно'});
    }
  });
});

app.listen(3000, () => {
  console.log('Сервер запущен на порту 3000');
});
