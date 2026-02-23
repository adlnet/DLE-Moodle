describe('test for access to personal data', () => {

    const admin = Cypress.env("adminJWT");
    const basic = Cypress.env("basicJWT");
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
    //   });

    it('Test an admin can get another user\'s data', { retries: 2 }, function() {
        cy.visitWithJWT("/", admin);

        cy.wait(3000);
        cy.get('[data-key="siteadminnode"] > .nav-link').click();
        cy.get('[data-key="users"] > .nav-link').click();
        cy.get('#linkusers > .container-fluid > :nth-child(3) > .col-sm-9 > .list-unstyled > :nth-child(1) > a').click();
        cy.get('#dropdownFiltersButton').click();
        cy.wait(500);
        cy.get('input[name="resetfilters"]').click({ force: true });
        cy.wait(500);
        cy.contains('a', 'Cypress Tester').click();
        cy.screenshot('Admin viewed User page');
    });

    it('Test Admin user can access their own data', { retries: 2 }, function() {
        cy.visitWithJWT("/", admin);

        cy.get('#user-menu-toggle').click();
        cy.wait(100);
        cy.contains('a.dropdown-item', 'Profile').click({force: true});
        cy.url().should('include', '/user/profile.php');
        cy.screenshot('Viewed User page');
    });
});