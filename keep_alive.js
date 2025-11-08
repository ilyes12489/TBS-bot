const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('TBS bot is alive!');
});

app.listen(3000, () => {
  console.log('✅ Keep-alive server is running');
});
