const { defineConfig } = require('cypress');
const {randomInt} = require('crypto');

const testtoken = require('./testToken.js');

const username1 = "basic";
const username2 = "admin";

const pretestJWT1 = testtoken.generatetestJWT('e2ebasic', 'basic@email.com')
const pretestJWT2 = testtoken.generatetestJWT('e2eadmin', 'admin@email.com')

module.exports = defineConfig({
  e2e: {
    // specPattern: ['cypress/e2e/General/*.cy.{js,jsx,ts,tsx}',
    // 'cypress/e2e/Courses/*.cy.{js,jsx,ts,tsx}',
    // 'cypress/e2e/admin/*.cy.{js,jsx,ts,tsx}',
    // 'cypress/e2e/Uploads/*.cy.{js,jsx,ts,tsx}'],
    specPattern: [
      'cypress/e2e/Courses/course.cy.{js,jsx,ts,tsx}',
      'cypress/e2e/admin/adminUI.cy.{js,jsx,ts,tsx}',
      'cypress/e2e/admin/dataAccess.cy.{js,jsx,ts,tsx}',
      'cypress/e2e/General/APIRejection.cy.{js,jsx,ts,tsx}',
      'cypress/e2e/General/debugging.cy.{js,jsx,ts,tsx}',
      'cypress/e2e/General/home.cy.{js,jsx,ts,tsx}',
      'cypress/e2e/General/SecurityLogs.cy.{js,jsx,ts,tsx}',
      'cypress/e2e/General/Privilege.cy.{js,jsx,ts,tsx}',
      'cypress/e2e/General/Personalinfo.cy.{js,jsx,ts,tsx}',
      'cypress/e2e/General/student.cy.{js,jsx,ts,tsx}',
    ],
  },
  env: {
    basicJWT: pretestJWT1,
    adminJWT: pretestJWT2,
  },
  defaultCommandTimeout: 9000,
  video: true,
  pageLoadTimeout: 60000,
});
