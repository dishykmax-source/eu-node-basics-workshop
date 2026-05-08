const { pipeline } = require('stream');
const fs = require('fs');
const zlib = require('zlib');

// Будемо архівувати input.txt у input.txt.gz
const inputPath = 'input.txt';
const outputPath = 'input.txt.gz';

// Спершу переконаємося, що вхідний файл існує (щоб тест не впав)
if (!fs.existsSync(inputPath)) {
  fs.writeFileSync(inputPath, 'Hello safe streams!');
}

// Використовуємо pipeline для об'єднання потоків
pipeline(
  // 1. Readable потік (читаємо файл)
  fs.createReadStream(inputPath),
  // 2. Transform потік (архівуємо)
  zlib.createGzip(),
  // 3. Writable потік (записуємо результат)
  fs.createWriteStream(outputPath),
  
  // 4. Колбек, який викликається в кінці АБО при помилці
  (err) => {
    if (err) {
      // Якщо сталася помилка, виводимо її (наприклад, файл зайнятий)
      console.error('Pipeline failed:', err.message);
    } else {
      // Якщо все пройшло успішно
      console.log('Pipeline succeeded: File compressed.');
    }
  }
);