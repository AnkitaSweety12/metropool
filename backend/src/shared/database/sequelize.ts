import { Sequelize } from "sequelize";

import { databaseConfig } from "../../config/database.config";

export const sequelize = new Sequelize(databaseConfig);