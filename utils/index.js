// utils/index.js
const axios = require("axios");

// Список агентов для ротации
const USER_AGENTS = [
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36 Edg/119.0.0.0",
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15",
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36",
];

const getRandomAgent = () =>
  USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)];

// Единственная и правильная функция fetchHtml
async function fetchHtml(url) {
  try {
    const { data } = await axios.get(url, {
      headers: {
        "User-Agent": getRandomAgent(),
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
        "Accept-Language": "ru-RU,ru;q=0.9,en-US;q=0.8,en;q=0.7",
        "Cache-Control": "no-cache",
        Pragma: "no-cache",
        Referer: "https://www.google.com/",
        Cookie:
          "sbjs_migrations=1418474375998%3D1; sbjs_current_add=fd%3D2025-12-27%2013%3A05%3A41%7C%7C%7Cep%3Dhttps%3A%2F%2Flombard-exclusive.ru%2Fproduct-category%2Fshvejczarskie-chasy%2F%7C%7C%7Crf%3D%28none%29; sbjs_first_add=fd%3D2025-12-27%2013%3A05%3A41%7C%7C%7Cep%3Dhttps%3A%2F%2Flombard-exclusive.ru%2Fproduct-category%2Fshvejczarskie-chasy%2F%7C%7C%7Crf%3D%28none%29; sbjs_current=typ%3Dtypein%7C%7C%7Csrc%3D%28direct%29%7C%7C%7Cmdm%3D%28none%29%7C%7C%7Ccmp%3D%28none%29%7C%7C%7Ccnt%3D%28none%29%7C%7C%7Ctrm%3D%28none%29%7C%7C%7Cid%3D%28none%29%7C%7C%7Cplt%3D%28none%29%7C%7C%7Cfmt%3D%28none%29%7C%7C%7Ctct%3D%28none%29; sbjs_first=typ%3Dtypein%7C%7C%7Csrc%3D%28direct%29%7C%7C%7Cmdm%3D%28none%29%7C%7C%7Ccmp%3D%28none%29%7C%7C%7Ccnt%3D%28none%29%7C%7C%7Ctrm%3D%28none%29%7C%7C%7Cid%3D%28none%29%7C%7C%7Cplt%3D%28none%29%7C%7C%7Cfmt%3D%28none%29%7C%7C%7Ctct%3D%28none%29; sbjs_udata=vst%3D1%7C%7C%7Cuip%3D%28none%29%7C%7C%7Cuag%3DMozilla%2F5.0%20%28Linux%3B%20Android%206.0%3B%20Nexus%205%20Build%2FMRA58N%29%20AppleWebKit%2F537.36%20%28KHTML%2C%20like%20Gecko%29%20Chrome%2F140.0.0.0%20Mobile%20Safari%2F537.36; sbjs_session=pgs%3D1%7C%7C%7Ccpg%3Dhttps%3A%2F%2Flombard-exclusive.ru%2Fproduct-category%2Fshvejczarskie-chasy%2F; _ym_uid=1766840744272539932; _ym_d=1766840744; _ym_isad=2; _ym_visorc=w",
      },
      timeout: 20000, // 20 сек
    });
    return data;
  } catch (e) {
    throw new Error(`Axios Error: ${e.response?.status || e.message}`);
  }
}

// Функция задержки
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Очистка текста
const cleanText = (text) => (text ? text.replace(/\s+/g, " ").trim() : "");

// Парсинг цены
const parsePrice = (str) => {
  if (!str) return 0;
  const clean = str.replace(/[^0-9]/g, "");
  return clean ? parseInt(clean, 10) : 0;
};

module.exports = { fetchHtml, sleep, cleanText, parsePrice };
