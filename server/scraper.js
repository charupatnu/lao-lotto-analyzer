/**
 * scraper.js
 * ตัวอย่างฟังก์ชันดึงผลหวยจากเว็บภายนอก (server-side scraping)
 * ปรับ URL และ selectors ตามเว็บไซต์จริงที่ต้องการดึงข้อมูล
 */
const axios = require('axios');
const cheerio = require('cheerio');

async function fetchLatestFromExample() {
  // ตัวอย่าง: ปรับ URL ของเว็บผลหวยที่ต้องการจริง
  const url = 'https://example.com/lao-lotto-latest';
  try {
    const res = await axios.get(url, { timeout: 10000 });
    const $ = cheerio.load(res.data);
    // ปรับ selector ตามโครงสร้างหน้าเว็บจริง
    const latest = $('meta[name="latest-number"]').attr('content') || null;
    return latest;
  } catch (err) {
    console.error('fetchLatestFromExample error', err.message);
    return null;
  }
}

module.exports = { fetchLatestFromExample };
