const sql = require('mssql');

const config = {
  user: 'testuser',
  password: '12345',
  server: 'localhost',
  database: 'CustomerDB',
  options: {
    trustServerCertificate: true
  }
};

async function testConnection() {
  try {
    await sql.connect(config);
    console.log("✅ Connected to SQL Server successfully!");
  } catch (err) {
    console.error("❌ Connection failed:", err);
  }
}

testConnection();
