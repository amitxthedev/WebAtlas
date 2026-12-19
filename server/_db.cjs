import mysql from 'mysql2/promise';
const conn = await mysql.createConnection({host:'localhost',port:3306,user:'root',password:'root'});
await conn.query('CREATE DATABASE IF NOT EXISTS webatlas');
await conn.end();
console.log('db ok');
