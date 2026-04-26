process.loadEnvFile();

const config = Object.freeze({
  PORT: process.env.PORT,
  SALT: process.env.SALT,
});

module.exports = { config };
