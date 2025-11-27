const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    //test server
     baseUrl: "https://bscit.sit.kmutt.ac.th/intproj25/pl1/itb-ecors", 
    //test local
    //baseUrl: "http://localhost/intproj25/pl1/itb-ecors", 
    keycloakUrl: "https://bscit.sit.kmutt.ac.th/intproj25/ft/keycloak/realms/itb-ecors",
    keycloakWaitMs: 200,
    regularWaitMs: 300,
    specPattern: "cypress/e2e/**/*.cy.js",
    experimentalRunAllSpecs: true,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});