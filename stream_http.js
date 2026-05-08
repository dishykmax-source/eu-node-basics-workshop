const http = require('http');
const fs = require('fs');
const path = require('path');

// Порт 3000, як того вимагає воркшоп
const port = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  // Отримуємо ім'я файлу з URL, або беремо 'file.txt' за замовчуванням
  const fileName = url.searchParams.get('fileName') || 'file.txt';
  const filePath = path.join(process.cwd(), fileName);

  // 1. Перевірка: чи існує файл (щоб сервер не впав)
  if (!fs.existsSync(filePath)) {
    res.statusCode = 404;
    return res.end('File not found');
  }

  res.writeHead(200, { 'Content-Type': 'text/plain' });

  // 2. Створюємо потік читання
  const src = fs.createReadStream(filePath);

  // 3. Обробка помилок стрімінгу
  src.on('error', (err) => {
    res.statusCode = 500;
    res.end('Server Error');
  });

  // 4. Стрімимо файл у відповідь
  src.pipe(res);
});

server.listen(port, () => {
  console.log(`HTTP stream server running on port ${port}`);
});