const axios = require("axios");
const cheerio = require("cheerio");

// Список подозрительных ссылок из ТЗ
const urls = [
  "https://watch-status.ru/catalog/shveytsarskie-chasy/",
  "https://lombard-exclusive.ru/",
  "https://skringo.ru/catalog/chasy/",
  "https://dauri.club/shop/",
];

const checkSite = async (url) => {
  try {
    console.log(`Checking: ${url}`);
    // Имитируем обычный браузер (User-Agent обязателен)
    const { data } = await axios.get(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
      },
    });

    const $ = cheerio.load(data);
    const title = $("title").text().trim();
    // Пытаемся найти хоть один товар (подставь класс товара, если знаешь, или просто ищи img/a)
    const contentSize = data.length;

    console.log(
      `✅ Status 200. Title: "${title}". Size: ${contentSize} bytes.`,
    );

    // Проверка на SPA (пустой HTML)
    if (contentSize < 5000) {
      console.warn(
        `⚠️ ПОДОЗРИТЕЛЬНО МАЛЫЙ РАЗМЕР! Возможно, контент грузится через JS.`,
      );
    }
  } catch (error) {
    if (error.response) {
      console.error(`❌ BLOCKED! Status: ${error.response.status}`);
      if (error.response.status === 403)
        console.error("Скорее всего стоит Cloudflare, DDoS-Guard или Qrator.");
    } else {
      console.error(`❌ Error: ${error.message}`);
    }
  }
  console.log("---");
};

(async () => {
  for (const url of urls) await checkSite(url);
})();
