const cheerio = require("cheerio");
const { fetchHtml, cleanText, parsePrice, sleep } = require("../utils");

async function parse(logger) {
  const SITE_NAME = "Lombard Exclusive";
  const CATEGORIES = [
    {
      url: "https://lombard-exclusive.ru/product-category/yuvelirnye-izdeliya/",
      type: "jewelry",
    },
    {
      url: "https://lombard-exclusive.ru/product-category/shvejczarskie-chasy/",
      type: "watch",
    },
  ];

  const allProducts = [];

  for (const category of CATEGORIES) {
    logger.info({
      msg: `Start parsing category: ${category.type}`,
      url: category.url,
    });
    console.log(`🔎 Сканируем каталог: ${category.url}`);

    try {
      const html = await fetchHtml(category.url);
      const $cat = cheerio.load(html);

      // Ищем ссылки
      const productLinks = [];
      // Пробуем более широкий селектор, если li.product не сработает
      const selectors = [
        "li.product a.custom-product-card_wrap",
        ".products .product a",
      ];

      selectors.forEach((sel) => {
        if (productLinks.length === 0) {
          $cat(sel).each((i, el) => {
            const link = $cat(el).attr("href");
            if (link) productLinks.push(link);
          });
        }
      });

      console.log(`✅ Найдено ссылок: ${productLinks.length}`); // ВАЖНО: Что тут напишет?

      const linksToParse = productLinks; // Можно поставить .slice(0, 1) для теста

      for (const itemUrl of linksToParse) {
        await sleep(1000);
        console.log(`⏳ Парсим товар: ${itemUrl}`);

        try {
          const productHtml = await fetchHtml(itemUrl);
          const $ = cheerio.load(productHtml);

          // --- ИЗВЛЕЧЕНИЕ ---
          const name = cleanText($(".product-title, h1").text());
          const brand = cleanText($(".product-brand, .brand").text());

          // Цены
          const prices = $(".product-price-item .price-final");
          const priceRubRaw = $(prices[1]).text();
          const mainPrice = parsePrice(priceRubRaw);

          // ID (пробуем разные места)
          const id = $(".product-price").attr("data-product-id") || "no-id";

          // СБОРКА
          const product = {
            url: itemUrl,
            category: category.type,
            id: id,
            name: name || "NAME NOT FOUND", // Маркер ошибки селектора
            price: mainPrice,
            availible: "В наличии",
            brand: brand,
            sost: "Б/У",
            options: [], // Опции пока опустим для краткости отладки
            error: false,
          };

          // Проверка на пустоту (для отладки)
          if (product.name === "NAME NOT FOUND") {
            console.warn(`⚠️ Внимание! Не нашли название товара.`);
          }

          allProducts.push(product);
        } catch (err) {
          console.error(`❌ Ошибка товара: ${err.message}`);
          allProducts.push({ url: itemUrl, error: true });
        }
      }
    } catch (e) {
      console.error(`❌ Ошибка каталога: ${e.message}`);
    }
  }

  return allProducts;
}

module.exports = parse;
