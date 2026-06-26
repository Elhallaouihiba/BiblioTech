const { Client } = require("pg");

const client = new Client({
  host: "localhost",
  port: 5432,
  user: "postgres",
  password: "1234",
  database: "postgres",
});

client.connect()
  .then(() => console.log("✅ Connected to PostgreSQL"))
  .catch(err => console.error("❌ Connection error:", err));

module.exports = client;
// const createTableBooks = `
// CREATE TABLE IF NOT EXISTS livres (
//   id SERIAL PRIMARY KEY,
//   name VARCHAR(50) NOT NULL,
//   author_name VARCHAR(100),
//   is_available BOOLEAN DEFAULT TRUE,
//   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
// );`;

// // 2. Initialiser l-DB (Création dial table)
// const initDB = async () => {
//   try {
//     // Khdmi b-pool.query direct safer & cleaner
//     await pool.query(createTableBooks);
//     console.log("DB is Connected & Table Checked/Created");
//   } catch (err) {
//     console.error("Oups something went wrong f-l-init:", err);
//   }
// };

// initDB();

// // 3. L-Routes ghadi ykouno 3la bra normal
// app.post("/livres", async (req, res) => {
//   try {
//     const { name, isAvailable, authorName } = req.body;

//     // Reddi l-bal l-tartib dial $1, $2, $3 matchi m3a columns w l-array l-ta7t
//     const insertQuery = `
//       INSERT INTO livres (name, author_name, is_available) 
//       VALUES ($1, $2, $3) 
//       RETURNING *;
//     `;

//     const result = await pool.query(insertQuery, [name, authorName, isAvailable]);

//     res.status(201).json({ 
//       message: "The Book has been created", 
//       book: result.rows[0] 
//     });

//   } catch (_err) {
//     console.error(_err);
//     res.status(403).json({ error: "Error Occurred please provide all information needed" });
//   }
// });

// const PORT = 5020;
// app.listen(PORT, () => {
//   console.log(`This app is listening on port ${PORT}`);
// });