/// <reference types="cypress" />


describe('Creer un compte, puis se connecter', () => {

    const username=`ciril_${Date.now()}`
    const password= 'password123'



    beforeEach(() => {
         cy.visit('https://www.demoblaze.com/');
    });

    it('creer un compte utilisateur', () => {
        cy.intercept('OPTIONS','**/signup').as('compteur')

        cy.get('#signin2').click();
        cy.get('#sign-username').type(username, {force: true});
        cy.get('#sign-password').type(password,{force: true});
        cy.get('.btn-primary').contains("Sign up").click();

        cy.on('window.alert',(validerAvecSucces)=>{
            expect(validerAvecSucces).to.equal('Sign up successful.');
        });

        cy.wait('@compteur');

    });

    it('Se connecter', () => {

        cy.intercept('OPTIONS','**/login').as('compteurConnecter')
        cy.get('#login2').click();
        cy.get('#loginusername').type(username,{force:true});
        cy.get('#loginpassword').type(password,{force:true});
        cy.get('.btn-primary').contains('Log in').click();

        cy.wait('@compteurConnecter');

    });

    it('Scroller vers le bas de la page', () => {
        cy.contains('Sony vaio i7').scrollIntoView();
    });

    it('Aller a la prochaine page', () => {
        cy.get('.page-link').contains('Next').click();

        cy.wait(5000);
    });

    

    it('Trouver le produit', () => {
      
        cy.contains('MacBook Pro').scrollIntoView

        cy.wait(5000);

    });

    

    it('Voir le produit', () => {
        cy.contains('MacBook Pro').click

        cy.wait(5000);
    
        cy.screenshot('Photo du produit');
    });


});
