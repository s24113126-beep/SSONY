const express = require('express');
const fs = require('fs');
const app = express();

// ===== PORT =====
const PORT = process.env.PORT || 3000;

// ===== Global Middleware（日誌）=====
app.use((req, res, next) => {
  const log = `[${new Date().toLocaleString()}] ${req.method} ${req.url}\n`;
  fs.appendFileSync('access.log', log);
  next();
});

// ===== Static Middleware =====
app.use(express.static('public'));

// ===== 載入 JSON =====
const lensData = require('./data/lens.json');
const { data } = lensData;

// ===== 動態產品頁 =====
app.get('/product/:model.html', (req, res) => {
  const model = req.params.model;

  const product = data.find(p => p.model === model);

  if (product) {
    res.send(`
      <h1>${product.name}</h1>
      <p>型號：${product.model}</p>
      <img src="${product.imageUrl}" width="300"/>
    `);
  } else {
    res.status(404).send('<h1>404 找不到型號</h1>');
  }
});

// ===== Admin 驗證 =====
app.get('/admin', (req, res) => {
  if (req.query.code === '521') {
    res.status(200).send('<h1>Welcome to Admin (歡迎進入後台)</h1>');
  } else {
    res.status(403).send('<h1>Access Denied (暗號錯誤)</h1>');
  }
});

// ===== 萬用 404 =====
app.all(/.*$/, (req, res) => {
  res.status(404).send(`
    <h1>404 Not Found</h1>
    <p>抱歉，路徑不存在</p>
  `);
});

// ===== 啟動伺服器 =====
app.listen(PORT, () => {
  console.log(`Server running at: http://localhost:${PORT}`);
});