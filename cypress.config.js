module.exports = {
  e2e: {
    specPattern: ["cypress/e2e/**/*.cy.js", "tests/cypress/e2e/**/*.cy.js"],
    supportFile: false,
    setupNodeEvents: require("./cypress/plugins"),
  },
}
