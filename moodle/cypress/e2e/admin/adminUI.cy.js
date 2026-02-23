describe('Test Moodle Admin home and browses all Admin pages', () => {
  
  // Uncomment for local testing
  // const localtest = "http://127.0.0.1";

  // Uncomment for local testing
  // Comment out cy.visitWithJWT("/", admin); in each test
  // beforeEach(() => {
  //   cy.visit(localtest);
  //   cy.wait(100);
  //   cy.contains('Log in').click();
  //   cy.get('input[placeholder="Username"]').type("cypress-admin");
  //   cy.wait(100);
  //   cy.get('input[placeholder="Password"]').type("Sekret!2345");
  //   cy.wait(100);
  //   cy.get('#loginbtn').click();
  //   })
  
  // Visiting the Moodle admin home page
  it('Visits the admin home page', { retries: 1 }, () => {
    // sign in to the admin page using JWT (For P1)
    cy.visit({
      url: '/',
      auth: {bearer:  Cypress.env('adminJWT')},
      failOnStatusCode: false,
    });

    // Check site admin page
    cy.wait(3000);
    cy.url().should('include', '/my');
    cy.get('.primary-navigation li a').contains('Site administration').click();
    cy.url().should('include', '/admin/search.php');
    cy.screenshot('GeneralAdmin');

    // Get the general user page
    cy.get('.secondary-navigation li a').contains('Users').click();
    cy.url().should('include', '/admin/search.php#linkusers');
    cy.screenshot('GeneralUserAdmin');

    // Get Courses
    cy.get('.secondary-navigation li a').contains('Courses').click();
    cy.url().should('include', '/admin/search.php#linkcourses');
    cy.screenshot('GeneralCourseAdmin');

    // Get Grades
    cy.get('.secondary-navigation li a').contains('Grades').click();
    cy.url().should('include', '/admin/search.php#linkgrades');
    cy.screenshot('GeneralGradesAdmin');

    // Get Plugins
    cy.get('.secondary-navigation li a').contains('Plugins').click();
    cy.url().should('include', '/admin/search.php#linkmodules');
    cy.screenshot('GeneralPluginAdmin');

    // Get Appearance
    cy.get('.secondary-navigation li a').contains('Appearance').click();
    cy.url().should('include', '/admin/search.php#linkappearance');
    cy.screenshot('GeneralAppearanceAdmin');

    // Get Server
    cy.get('.secondary-navigation li a').contains('Server').click();
    cy.url().should('include', '/admin/search.php#linkserver');
    cy.screenshot('GeneralServerSettingsAdmin');

    // //Get Reports
    // cy.get('.secondary-navigation li a').contains('Reports').click()//visit('/admin/search.php#linkreports')
    // cy.url().should('include', '/admin/search.php#linkreports')
    // cy.screenshot('GeneralReportsAdmin')

    // //Get Development
    // cy.get('.secondary-navigation li a').contains('Development').click()
    // cy.url().should('include', '/admin/search.php#linkdevelopment')
    // cy.screenshot('GeneralDevelopmentAdmin')
  });
});