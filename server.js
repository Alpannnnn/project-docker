const express = require("express");
const app = express();
const path = require('path');

// FIX: Biar semua file (script.js, gambar, dll) di root bisa dibaca
app.use(express.static(__dirname));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});