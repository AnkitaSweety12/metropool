import app from "./app";

import { env } from "./config/env.config";

import { sequelize } from "./shared/database/sequelize";

import { logger } from "./shared/logger/logger";

import type { Server } from "node:http";

let server: Server | undefined;

let shuttingDown = false;

async function startServer(): Promise<void> {
  try {
    // Step 1: Verify PostgreSQL connection
    await sequelize.authenticate();

    logger.info(
      "PostgreSQL connection established successfully"
    );

    // Step 2: Start Express server
    server = app.listen(env.PORT, () => {
      logger.info(
        { port: env.PORT },
        "MetroPool API started successfully"
      );
    });

    // Handle HTTP server errors
    server.on("error", (error) => {
      logger.error(
        { err: error },
        "HTTP server error"
      );

      process.exitCode = 1;

      void shutdown();
    });

  } catch (error) {
    logger.error(
      { err: error },
      "Application startup failed"
    );

    process.exitCode = 1;

    await sequelize.close();
  }
}

async function shutdown(): Promise<void> {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;

  logger.info("Application shutdown initiated");

  try {
    // Stop accepting new HTTP connections
    if (server) {
      await new Promise<void>((resolve, reject) => {
        server!.close((error) => {
          if (error) {
            reject(error);
          } else {
            resolve();
          }
        });
      });
    }

    // Close PostgreSQL connections
    await sequelize.close();

    logger.info("Application shutdown completed");

  } catch (error) {
    logger.error(
      { err: error },
      "Application shutdown failed"
    );

    process.exitCode = 1;
  }
}

// Handle termination signals
process.on("SIGINT", () => {
  void shutdown();
});

process.on("SIGTERM", () => {
  void shutdown();
});

// Start application
void startServer();