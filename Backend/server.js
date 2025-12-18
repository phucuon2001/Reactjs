const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const app = express();

app.use(cors()); // bật CORS nếu dùng React frontend

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '123456',
  database: 'MySQL'
});

db.connect(err => {
  if (err) {
    console.error('Lỗi kết nối MySQL:', err);
    return;
  }
  console.log('Kết nối MySQL thành công!');
});

app.get('/', (req, res) => {
  const sqlQuery = 'SELECT * FROM dbconnect.table01';

  db.query(sqlQuery, (err, results) => {
    if (err) {
      console.error('Lỗi truy vấn MySQL:', err);
      return res.status(500).send('Lỗi máy chủ nội bộ');
    }

    return res.json(results);
  });
});

app.listen(3036, () => {
  console.log('Server đang chạy ở cổng 3036');
});
