const http = require('http');
const fs = require('fs');
const path = require('path');
const { Transform } = require('stream');

const port = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const fileName = url.searchParams.get('fileName');

  // Умова: шлях має бути /upper і мати параметр fileName
  if (url.pathname !== '/upper' || !fileName) {
    res.statusCode = 400;
    return res.end('Bad Request: Missing fileName or wrong path');
  }

  const filePath = path.join(process.cwd(), fileName);

  // Перевірка наявності файлу
  if (!fs.existsSync(filePath)) {
    res.statusCode = 400;
    return res.end('Bad Request: File not found');
  }

  // Створюємо потік трансформації прямо тут (для стабільності на Windows)
  const upperCaseTr = new Transform({
    transform(chunk, encoding, callback) {
      // Робимо чанк текстом і перетворюємо в UPPERCASE
      this.push(chunk.toString().toUpperCase());
      callback();
    }
  });

  res.writeHead(200, { 'Content-Type': 'text/plain' });
  
  const src = fs.createReadStream(filePath);
  
  // Обробка помилок читання
  src.on('error', () => {
    if (!res.headersSent) res.statusCode = 400;
    res.end();
  });

  // Ланцюжок: Readable -> Transform -> Writable (Response)
  src.pipe(upperCaseTr).pipe(res);
});

server.listen(port, () => {
  console.log(`Transform server running on port ${port}`);
});