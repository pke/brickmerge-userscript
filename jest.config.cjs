module.exports = {
  testEnvironment: "node",
  // The *.spec.ts examples belong to Playwright, *.test.mjs to node:test.
  testMatch: ["<rootDir>/tests/**/*.test.[jt]s"],
  transform: {
    "^.+\\.[jt]s$": ["babel-jest", { configFile: require.resolve("./tests/babel.config.js") }],
  },
}
