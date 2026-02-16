import mysql from 'mysql2/promise';
export const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'test1'
});

//Centralizamos la configuracion de la base de datos