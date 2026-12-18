import type { Options } from "sequelize";
import { env } from "./env.config";

export const databaseConfig: Options = {
  dialect: "postgres",

  host: env.DB_HOST,
  port: env.DB_PORT,

  database: env.DB_NAME,
  username: env.DB_USER,
  password: env.DB_PASSWORD,

  logging: false,

  pool: {
    max: env.DB_POOL_MAX,
    min: env.DB_POOL_MIN,
    idle: env.DB_POOL_IDLE,
    acquire: env.DB_POOL_ACQUIRE,
  },
};
