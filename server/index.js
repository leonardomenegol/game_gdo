const express = require('express');
const cors = require('cors');
const path = require('path');

require('./db');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/animals', express.static(path.join(__dirname, '../'), {
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.jpg')) res.setHeader('Cache-Control', 'public, max-age=86400');
  }
}));

app.use('/api/users', require('./routes/users'));
app.use('/api/streak', require('./routes/streak'));
app.use('/api/progress', require('./routes/progress'));
app.use('/api/reflections', require('./routes/reflections'));

app.listen(PORT, () => {
  console.log(`GDO Server rodando em http://localhost:${PORT}`);
});
