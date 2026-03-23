import dotenv from 'dotenv';

import mysql from 'mysql2/promise';

dotenv.config();

console.log(process.env.DB_USER);
console.log(process.env.DB_PASSWORD);


export const pool= mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  password: process.env.DB_PASSWORD,
  waitForConnections: true,
  connectionLimit: 10,
  maxIdle: 10, 
  idleTimeout: 60000, 
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,

});




