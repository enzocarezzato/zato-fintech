describe('Login', () => {
  it('Deve entrar com e-mail e senha corretos', () => {
    cy.visit('/login')
    cy.get('[data-test="campo-email"]').type('enzo@zato.com')
    cy.get('[data-test="campo-senha"]').type('123456')
    cy.get('[data-test="botao-entrar"]').click()
    cy.contains('Olá,').should('be.visible')

  })
})