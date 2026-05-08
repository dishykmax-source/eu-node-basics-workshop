const fs = require('fs');

// Отримуємо шлях до файлу як аргумент консолі
const filePath = process.argv[2];

if (!filePath) {
  console.error('Usage: node stream_counter.js <file_path>');
  process.exit(1);
}

let chunksCount = 0;
let totalBytes = 0;

// 1. Створюємо Readable потік
const readable = fs.createReadStream(filePath);

// 2. Слухаємо подію 'data' (прийшов чанк)
readable.on('data', (chunk) => {
  chunksCount++;
  totalBytes += chunk.length;
});

// 3. Коли файл повністю прочитано
readable.on('end', () => {
  // Виводимо результат саме в такому форматі, як просить воркшоп
  console.log(`Chunks: ${chunksCount}`);
  console.log(`Total bytes: ${totalBytes}`);
});

// 4. Обробка помилки (наприклад, файл не існує)
readable.on('error', (err) => {
  console.error(`Error: ${err.message}`);
});