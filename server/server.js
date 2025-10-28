const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { fetchLatestFromExample } = require('./scraper');

const app = express();
app.use(cors());
app.use(express.json());

const DATA_PATH = path.join(__dirname, '..', 'data', 'history.json');
function loadHistory() {
  try {
    const raw = fs.readFileSync(DATA_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch (e) {
    return { full_numbers: [] };
  }
}

// API: ผลย้อนหลังทั้งหมด
app.get('/api/history', (req, res) => {
  const data = loadHistory();
  res.json(data);
});

// API: ผลล่าสุด (จากไฟล์หรือ scraper fallback)
app.get('/api/latest', async (req, res) => {
  const data = loadHistory();
  const latestFromFile = data.full_numbers.length ? data.full_numbers[0] : null;
  if (latestFromFile) return res.json({ latest: latestFromFile, source: 'file' });
  const latest = await fetchLatestFromExample();
  res.json({ latest, source: 'scraper' });
});

// ฟังก์ชันวิเคราะห์เชิงสถิติ (ง่าย): สร้างการคาดการณ์ 4,3,2 ตัว
function analyzePredict(fullNumbers) {
  // fullNumbers assumed list of strings, most recent first
  // Build digit frequency per position (right-aligned)
  const posCounts = {}; // position -> {digit:count}
  const maxPos = 6;
  for (let i = 0; i < maxPos; i++) posCounts[i] = {};
  for (const s of fullNumbers) {
    const padded = s.toString().padStart(maxPos, '0').slice(-maxPos);
    for (let i = 0; i < maxPos; i++) {
      const d = padded[i];
      posCounts[i][d] = (posCounts[i][d] || 0) + 1;
    }
  }
  // helper: get top digits for a position
  function topDigitsForPos(pos, topN=3) {
    const arr = Object.entries(posCounts[pos] || {}).sort((a,b)=>b[1]-a[1]);
    return arr.slice(0, topN).map(x=>x[0]);
  }
  // 4-digit prediction (use positions last 4 digits -> pos 2..5)
  const posIdx4 = [2,3,4,5];
  const topChoices4 = posIdx4.map(p=>topDigitsForPos(p,3));
  const candidates4 = [];
  for (const a of topChoices4[0]) for (const b of topChoices4[1]) for (const c of topChoices4[2]) for (const d of topChoices4[3]) {
    candidates4.push(a+b+c+d);
  }
  // score by product of positional freq (simple)
  function scoreNumber(numStr, positions) {
    let score = 1;
    for (let i=0;i<positions.length;i++) {
      const pos = positions[i];
      const digit = numStr[i];
      const cnt = posCounts[pos][digit] || 1;
      score *= cnt;
    }
    return score;
  }
  // score for 4-digit: positions array for digits
  const scored4 = candidates4.map(s => ({n:s, score: scoreNumber(s, posIdx4)})).sort((a,b)=>b.score-a.score).slice(0,10);

  // 3-digit tail (positions 3..5)
  const posIdx3 = [3,4,5];
  const topChoices3 = posIdx3.map(p=>topDigitsForPos(p,4));
  const candidates3 = [];
  for (const a of topChoices3[0]) for (const b of topChoices3[1]) for (const c of topChoices3[2]) candidates3.push(a+b+c);
  const scored3 = candidates3.map(s=>({n:s, score: scoreNumber(s,posIdx3)})).sort((a,b)=>b.score-a.score).slice(0,10);

  // 2-digit tail (positions 4..5)
  const posIdx2 = [4,5];
  const topChoices2 = posIdx2.map(p=>topDigitsForPos(p,6));
  const candidates2 = [];
  for (const a of topChoices2[0]) for (const b of topChoices2[1]) candidates2.push(a+b);
  const scored2 = candidates2.map(s=>({n:s, score: scoreNumber(s,posIdx2)})).sort((a,b)=>b.score-a.score).slice(0,10);

  return {pred4: scored4, pred3: scored3, pred2: scored2};
}

app.get('/api/predict', (req, res) => {
  const data = loadHistory();
  const full = data.full_numbers || [];
  const pred = analyzePredict(full);
  res.json({ updated: new Date().toISOString(), pred });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log('Server running on', PORT));
