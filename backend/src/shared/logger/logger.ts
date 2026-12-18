import pino from "pino";

import { env } from "../../config/env.config";

export const logger = pino({
  level: env.NODE_ENV === "production" ? "info" : "debug",

  base: {
    application: "MetroPool",
  },

  redact: {
    paths: [
      "password",
      "passwordHash",
      "token",
      "accessToken",
      "refreshToken",
      "req.headers.authorization",
      "config.password",
    ],
    censor: "[REDACTED]",
  },
});