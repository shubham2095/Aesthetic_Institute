import { app } from './app.js';
import { config } from './config.js';
import { pool } from './db.js';

await pool.query('SELECT 1');

app.listen(config.port, (error) => {
  if (error) throw error;
  console.log(`Server running on http://localhost:${config.port}`);
});
