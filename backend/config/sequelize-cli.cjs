require("dotenv").config();

const required = [
  "DB_HOST",
  "DB_PORT",
  "DB_NAME",
  "DB_MIGRATION_USER",
  "DB_MIGRATION_PASSWORD",
];

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

const config = {
  username: process.env.DB_MIGRATION_USER,
  password: process.env.DB_MIGRATION_PASSWORD,
  database: process.env.DB_NAME,
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  dialect: "postgres",
  logging: false,
};

module.exports = {
  development: config,
  test: config,
  production: config,
};