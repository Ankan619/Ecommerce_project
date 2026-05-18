const express = require('express');
const mysql = require('mysql2');

const app = express();
const cors = require('cors');
app.use(cors());

const connection = mysql.createConnection({
  host: 'mysql',
  user: 'root',
  password: 'admin123',
  database: 'ecommerce'
});

app.get('/products', (req, res) => {

  connection.query(
    'SELECT * FROM products',
    (err, results) => {

      if(err){
        res.send(err);
      } else {
        res.json(results);
      }
    }
  );
});

app.listen(5000, () => {
  console.log('Backend running');
});
