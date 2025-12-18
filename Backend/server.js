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

app.post('/create', express.json(), (req, res) => {
  const { Ma, Ten } = req.body;
  const sqlInsert = 'INSERT INTO dbconnect.table01 (Ma, Ten) VALUES (?, ?)';

  db.query(sqlInsert, [Ma, Ten], (err, results) => {
    if (err) {
      console.error('Lỗi chèn dữ liệu vào MySQL:', err);
      return res.status(500).send('Lỗi máy chủ nội bộ');
    }

    return res.status(201).send('Sinh viên được tạo thành công');
  });
});

app.put('/update/:id', express.json(), (req, res) => {
  const { Ma, Ten } = req.body;
  const sqlUpdate = 'UPDATE dbconnect.table01 SET Ma = ?, Ten = ? WHERE ID = ?';
  const values = [
    req.body.Ma,  
    req.body.Ten
  ];
  const id = req.params.id;
  db.query(sqlUpdate, [...values, id], (err, results) => {
    if (err) {
      console.error('Lỗi cập nhật dữ liệu trong MySQL:', err);
      return res.status(500).send('Lỗi máy chủ nội bộ');
    }
    
    return res.send('Sinh viên được cập nhật thành công');
  });
});

app.delete('/delete/:id', (req, res) => {
  const id = req.params.id;

  const sqlDelete = 'DELETE FROM dbconnect.table01 WHERE ID = ?';

  db.query(sqlDelete, [id], (err, results) => {
    if (err) {
      console.error('Lỗi xóa dữ liệu trong MySQL:', err);
      return res.status(500).send('Lỗi máy chủ nội bộ');
    }

    return res.send('Sinh viên được xóa thành công');
  });
});


app.listen(3036, () => {
  console.log('Server đang chạy ở cổng 3036');
});
