require('dotenv').config();

module.exports = {
  baseURL: process.env.BASE_URL,
  browser: process.env.BROWSER,
  headless: process.env.HEADLESS === 'true',
  email: process.env.EMAIL,
  password: process.env.PASSWORD,
  timeout: Number(process.env.TIMEOUT) || 60000,
  screenshot: process.env.SCREENSHOT,
  video: process.env.VIDEO,
  trace: process.env.TRACE
};