const { existsSync } = require("node:fs")

// Use an installed Chrome when the pinned Puppeteer browser is not available.
async function browserOptions(puppeteer) {
  if (process.env.PUPPETEER_EXECUTABLE_PATH) {
    return { executablePath: process.env.PUPPETEER_EXECUTABLE_PATH }
  }
  try {
    if (existsSync(await puppeteer.executablePath())) return {}
  } catch {
    // A Puppeteer installation may omit the bundled browser.
  }
  const executablePath = [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"
  ].find(existsSync)
  return executablePath ? { executablePath, headless: "new" } : {}
}

module.exports = browserOptions
