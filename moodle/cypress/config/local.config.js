const { defineConfig } = require('cypress');
const {randomInt} = require('crypto');

const testtoken = require('./testToken.js');

const username1 = "basic-user";
const username2 = "admin-user";

const pretestJWT1 = testtoken.generatetestJWT(username1, 'basic@email.com', 'e2ebasic', 'e2ebasic')
const pretestJWT2 = testtoken.generatetestJWT(username2, 'admin@email.com', 'e2eadmin', 'e2eadmin')

module.exports = defineConfig({
  chromeWebSecurity: false,
  e2e: {
    specPattern: [
      'cypress/e2e/General/*.cy.{js,jsx,ts,tsx}',
      'cypress/e2e/Courses/*.cy.{js,jsx,ts,tsx}',
      'cypress/e2e/admin/*.cy.{js,jsx,ts,tsx}',
    ],
    baseUrl: 'http://localhost',
    experimentalStudio: true,
    exludeSpecPattern: [
      'cypress/e2e/Uploads/*.cy.{js,jsx,ts,tsx}'
    ]
  },
  env: {
    basicJWT: pretestJWT1,
    adminJWT: pretestJWT2,
  },
  defaultCommandTimeout: 9000,
});

