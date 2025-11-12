const config = {
  user: 'testuser',
  password: '12345',
  server: 'localhost',
  port: 1433,
  database: 'CustomerDB',
  options: {
    encrypt:false,
    trustServerCertificate: true
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000
  }
};

module.exports = config;
