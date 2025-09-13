const winston = require("winston");
const path = require("path");

const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.printf(({ timestamp, level, message }) => {
      return `${timestamp} [${level.toUpperCase()}]: ${message}`;
    })
  ),
  transports: [
    new winston.transports.File({
      filename: path.join(__dirname, "../logs/app.log"),
    }),
    new winston.transports.Console(),
  ],
});

function logMiddleware(req, res, next) {
  res.on("finish", () => {
    const logMsg = `${req.method} ${req.originalUrl} ${res.statusCode}`;
    if (res.statusCode >= 500) {
      logger.error(logMsg);
    } else if (res.statusCode >= 400) {
      logger.warn(logMsg);
    } else {
      logger.info(logMsg);
    }
  });
  next();
}

module.exports = logMiddleware;
