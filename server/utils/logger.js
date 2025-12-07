/**
 * Logger Utility
 * Simple logging with timestamps
 */
const fs = require('fs');
const path = require('path');

const LOG_DIR = path.join(__dirname, '../logs');

// Create logs directory if it doesn't exist
if (!fs.existsSync(LOG_DIR)) {
  fs.mkdirSync(LOG_DIR, { recursive: true });
}

class Logger {
  constructor() {
    this.isDev = process.env.NODE_ENV !== 'production';
  }

  getTimestamp() {
    return new Date().toISOString();
  }

  writeToFile(level, message, data) {
    if (process.env.LOG_FILE === 'false') return; // disable file logging if needed

    const logFile = path.join(LOG_DIR, `${level.toLowerCase()}-${new Date().toISOString().split('T')[0]}.log`);
    const logEntry = `[${this.getTimestamp()}] ${level}: ${message}${data ? ' ' + JSON.stringify(data) : ''}\n`;
    
    try {
      fs.appendFileSync(logFile, logEntry);
    } catch (e) {
      console.error('Failed to write to log file:', e.message);
    }
  }

  info(message, data) {
    const output = `[INFO] ${message}`;
    if (this.isDev) console.log(output, data || '');
    this.writeToFile('INFO', message, data);
  }

  warn(message, data) {
    const output = `[WARN] ${message}`;
    if (this.isDev) console.warn(output, data || '');
    this.writeToFile('WARN', message, data);
  }

  error(message, data) {
    const output = `[ERROR] ${message}`;
    if (this.isDev) console.error(output, data || '');
    this.writeToFile('ERROR', message, data);
  }

  debug(message, data) {
    if (this.isDev) {
      const output = `[DEBUG] ${message}`;
      console.debug(output, data || '');
    }
    this.writeToFile('DEBUG', message, data);
  }
}

module.exports = new Logger();
