// Ensina o TypeScript que o comando cy.login existe (como uma interface em Java)
declare global {
  namespace Cypress {
    interface Chainable {
      login(email: string, senha: string): Chainable<void>
    }
  }
}

// O comando em si: abre a tela de login, preenche e clica em Entrar
Cypress.Commands.add('login', (email: string, senha: string) => {
  cy.visit('/login')
  cy.get('[data-test="campo-email"]').type(email)
  cy.get('[data-test="campo-senha"]').type(senha)
  cy.get('[data-test="botao-entrar"]').click()
})

export {}