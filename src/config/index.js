process.loadEnvFile();

const config = Object.freeze({
  PORT: process.env.PORT,
  SALT: process.env.SALT,
  DB_URL: process.env.DB
});

module.exports = { config };
