import mysql from 'mysql2/promise';
import { config } from './config.js';

export const pool = mysql.createPool({ ...config.db, connectionLimit: 10, timezone: 'Z', charset: 'utf8mb4' });

export const query = async (sql, params = []) => (await pool.query(sql, params))[0];
