
// ตัวอย่าง Node.js API
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
app.get('/api/predict', (req, res) => {
  res.json({
    next_4digit: ["1234","5678"],
    next_3digit: ["234","678"],
    next_2digit: ["34","78"]
  });
});
app.listen(port, () => console.log(`Server running on port ${port}`));
