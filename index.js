// index.js
const fs = require("fs");
const path = require("path");
const pino = require("pino");

// Импорт парсеров
const parseLombard = require("./parsers/lombard-exclusive");

// --- НАСТРОЙКА ПУТЕЙ ---
const RESULT_DIR = "./result";
// Создаем папку, если нет
if (!fs.existsSync(RESULT_DIR)) {
  fs.mkdirSync(RESULT_DIR);
}

const LOG_FILE = path.join(RESULT_DIR, "parser.log");
const OUTPUT_FILE = path.join(RESULT_DIR, "output.json");

// Логгер
fs.writeFileSync(LOG_FILE, "");
const logger = pino(
  pino.transport({ target: "pino/file", options: { destination: LOG_FILE } }),
);

async function main() {
  console.log("🚀 Main parser started...");
  let allData = [];

  // --- ЗАПУСК ---
  const lombardData = await parseLombard(logger);
  allData = allData.concat(lombardData);

  // Сохранение
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(allData, null, 2));

  console.log("------------------------------------------------");
  console.log(`🎉 FINISH. Total items: ${allData.length}`);
  console.log(`📂 Saved to: ${OUTPUT_FILE}`);
}

main();
