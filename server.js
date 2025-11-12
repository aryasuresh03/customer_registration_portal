const express = require('express');
const bodyParser = require('body-parser');
const sql = require('mssql');
const cors = require('cors');
const path = require('path');
const config = require('./dbconfig');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// helper: connect and return pool
async function getPool() {
  if (!global._mssqlPool) {
    global._mssqlPool = await sql.connect(config);
  }
  return global._mssqlPool;
}

// ✅ TEST CONNECTION ROUTE
app.get('/testdb', async (req, res) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query('SELECT 1 AS test');
    res.json({ success: true, message: '✅ Database connected successfully!', result: result.recordset });
  } catch (err) {
    console.error('DB Connection Test Failed:', err);
    res.status(500).json({ success: false, message: '❌ Database connection failed', error: err.message });
  }
});

// Insert customer
app.post('/api/customers', async (req, res) => {
  const { CompanyName, CompanyMailID, CompanyAddress, CompanyContact1, CompanyContact2, Country } = req.body;
  try {
    const pool = await getPool();
    await pool.request()
      .input('CompanyName', sql.NVarChar(100), CompanyName)
      .input('CompanyMailID', sql.NVarChar(100), CompanyMailID)
      .input('CompanyAddress', sql.NVarChar(200), CompanyAddress)
      .input('CompanyContact1', sql.NVarChar(50), CompanyContact1)
      .input('CompanyContact2', sql.NVarChar(50), CompanyContact2)
      .input('Country', sql.NVarChar(50), Country)
      .query(`INSERT INTO Customers 
              (CompanyName, CompanyMailID, CompanyAddress, CompanyContact1, CompanyContact2, Country)
              VALUES (@CompanyName, @CompanyMailID, @CompanyAddress, @CompanyContact1, @CompanyContact2, @Country)`);
    res.status(200).json({ message: 'Customer added successfully' });
  } catch (err) {
    console.error('Insert Error:', err);
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});

// Fetch all customers
app.get('/api/customers', async (req, res) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query('SELECT * FROM Customers ORDER BY ID DESC');
    res.json(result.recordset);
  } catch (err) {
    console.error('Fetch Error:', err);
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});

// Search via stored procedure
app.get('/api/search', async (req, res) => {
  const q = req.query.q || '';
  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('SearchTerm', sql.NVarChar(100), q)
      .execute('SearchCustomers');
    res.json(result.recordset);
  } catch (err) {
    console.error('Search Error:', err);
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});

// fallback to index.html for SPA-like behavior
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
