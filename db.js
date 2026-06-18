// const mysql = require('mysql2');

// const pool = mysql.createPool({
//   host: 'localhost',
//   user: 'root',
//   database: 'movie_app',
//   password: 'salvation100',
//   waitForConnections: true,
//   connectTimeout: 1000
// });

// module.exports = pool.promise();

const mysql = require('mysql2');

const pool = mysql.createPool({
  // FIXED: Hostname matches your screenshot exactly now
  host: 'gateway01.eu-central-1.prod.aws.tidbcloud.com',
  user: '21BM64Aj8m3C3iz.root',
  password: 'aFckcboevQWFh5TN',
  database: 'movie_app', 
  port: 4000,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  connectTimeout: 15000,  
  ssl: {
    minVersion: 'TLSv1.2',
    rejectUnauthorized: true
  }
});

module.exports = pool.promise();
