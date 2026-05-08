const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  // Ми приймаємо дані тільки через POST/PUT
  if (req.method !== 'POST' && req.method !== 'PUT') {
    res.statusCode = 405;
    return res.end('Method Not Allowed');
  }

  // Отримуємо назву файлу, куди писати, з URL
  const url = new URL(req.url, `http://${req.headers.host}`);
  const fileName = url.searchParams.get('fileName') || 'uploaded.txt';
  const filePath = path.join(process.cwd(), fileName);

  // 1. Створюємо потік запису у файл
  const dest = fs.createWriteStream(filePath);

  // 2. Обробка помилок запису
  dest.on('error', (err) => {
    res.statusCode = 500;
    res.end('Error writing to file');
  });

  // 3. Перенаправляємо тіло запиту (Readable stream) у файл (Writable stream)
  req.pipe(dest);

  // 4. Коли запис завершено
  req.on('end', () => {
    res.statusCode = 200;
    res.end('File uploaded successfully!');
  });
});

server.listen(port, () => {
  console.log(`Upload server running on port ${port}`);
});